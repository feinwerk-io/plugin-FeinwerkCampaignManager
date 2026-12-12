/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { reactive, watch } from 'vue';
import { translate } from 'CoreHome';
import {
  addPlatformCampaign, addPlatformLink, fetchPlatformCampaigns, fetchPlatformConvention, Link,
  LinkForm, PlatformCampaign, PlatformConvention, PlatformField, PlatformLinkInput,
  previewPlatformLink, Template,
} from './api';
import plainText from './plainText';
import { isPassing, splitPlatformError } from './platformReason';

const PREFIX = 'FeinwerkCampaignManager_';

/** a pause in typing, not every keystroke: the connection shares 120 requests per minute */
const SEARCH_PAUSE = 500;
const PREVIEW_PAUSE = 800;

/** campaigns shown; one more is asked for, to know that there are more */
const SHOWN = 8;

/** Matomo's AjaxHelper never answers when the connection drops, so nothing waits longer */
const PATIENCE = 30000;
export const PATIENCE_WRITING = 60000;

export type LinkType = 'link' | 'short' | 'qr';

/** what the store reads from the builder: getters, as the builder replaces its form as a whole */
export interface PlatformLinkSource {
  idSite: number;
  form: () => LinkForm;
  /** what the workspace allows (getConnectionStatus features) */
  features: () => { shortLinks: boolean; qrCodes: boolean };
  /** the builder's channel tile, sent when the workspace has a channel of that key */
  channelKey: () => string;
  setField: (field: string, value: string) => void;
  /** why the builder's own fields do not allow the link ('' when they do) */
  blocked: () => string;
  /** the target is none of this website's addresses */
  foreignTarget: () => boolean;
}

/** a platform field key as the builder names the field */
const FIELD_LABELS: Record<string, string> = {
  target_url: 'FieldTargetUrl',
  source: 'FieldSource',
  medium: 'FieldMedium',
  campaign: 'FieldCampaign',
  campaign_id: 'FieldCampaign',
  content: 'FieldContent',
  term: 'FieldKeyword',
  keyword: 'FieldKeyword',
  placement: 'FieldPlacement',
  id: 'FieldCampaignId',
};

const FORM_FIELDS: Record<string, keyof LinkForm> = {
  source: 'source', medium: 'medium', content: 'content', term: 'keyword',
};

function tr(key: string, ...args: string[]): string {
  return translate(PREFIX + key, ...args);
}

/** the sentence of an error, its code word kept apart (platformReason) */
function explain(e: Error, fallback: string): { reason: string; text: string } {
  const { reason, text } = splitPlatformError(e && e.message ? plainText(e.message) : '');
  return { reason, text: text || tr(fallback) };
}

/** the call, or an error "no_answer" when it does not answer within the limit */
export function within<T>(call: Promise<T>, limit = PATIENCE): Promise<T> {
  return Promise.race([call, new Promise<T>((resolve, reject) => {
    window.setTimeout(() => reject(new Error('no_answer: ')), limit);
  })]);
}

/** a value as the lists are compared: the platform normalises case, umlauts and separators */
function fold(value: string): string {
  return value.trim().toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\s_-]+/g, '-');
}

/** a value the ad platform fills in ({gclid}, {{ad.name}}, __CID_NAME__) */
const PLACEHOLDER = /\{[^}]*\}|__[A-Z0-9_]+__/;

/** the fields that can hold one */
const PLACEHOLDER_FIELDS: (keyof LinkForm)[] = [
  'source', 'medium', 'content', 'keyword', 'placement',
];

/**
 * The builder's tiles while the website is in the workspace: its channel cards, then its ad
 * networks. A card whose medium (or source, or every platform) the workspace's lists no longer
 * hold is left out, as the platform would refuse its links.
 */
export function workspaceTiles(conv: PlatformConvention['convention']): Template[] {
  const list = (key: string): string[] | null => {
    const field = conv.fields.find((f) => f.key === key && f.type === 'list' && f.values.length);
    return field ? field.values.map((v) => fold(`${v.value}`)) : null;
  };
  const mediums = list('medium');
  const sources = list('source');
  const tiles: Template[] = [];
  (conv.channels || []).forEach((c) => {
    const medium = `${c.medium || ''}`;
    const source = c.source === null || c.source === undefined ? '' : `${c.source}`;
    let platforms = (c.platforms || []).map((p) => `${p.source}`).filter((v) => v !== '');
    if (medium === '' || (mediums && !mediums.includes(fold(medium)))) {
      return;
    }
    if (sources) {
      platforms = platforms.filter((v) => sources.includes(fold(v)));
      if (source !== '' ? !sources.includes(fold(source)) : !platforms.length) {
        return;
      }
    }
    tiles.push({
      key: c.key, label: c.label, source, medium, sources: platforms, kind: 'channel',
    });
  });
  (conv.networks || []).forEach((n) => {
    const values = n.values || {};
    const medium = `${values.medium || ''}`;
    if (medium === '') {
      return;
    }
    tiles.push({
      key: n.key,
      label: n.label,
      source: `${values.source || ''}`,
      medium,
      sources: [],
      kind: 'network',
      // none (also emptied in the workspace) leaves the person's own value alone
      content: values.content ? `${values.content}` : undefined,
      term: values.term ? `${values.term}` : undefined,
    });
  });
  return tiles;
}

/** an error of the platform's preview, with the builder's field it is about */
export interface PreviewError {
  field: string;
  text: string;
}

/**
 * The connected link builder's state and calls, without any DOM: the workspace's campaign for the
 * link, the link type, the platform's preview and the created link. The builder's parts (step 3:
 * PlatformCampaignPicker, step 4: PlatformLinkType, "Your link": PlatformLinkResult) show it; each
 * moves the focus itself when the state it shows changes. The builder's campaign field is the
 * search: its text finds the workspace's campaigns, a chosen campaign writes its value there.
 * It lives while this Matomo is connected, the user may write and no saved link is edited;
 * dispose() ends it: watchers, timers and late answers.
 */
export class PlatformLink {
  source: PlatformLinkSource;

  convention: PlatformConvention['convention'] | null = null;

  website: PlatformConvention['website'] | null = null;

  loading = false;

  /** the convention could not be read: this website or the platform cannot be used now */
  error = '';

  /** the code word of the error (no_website, lost, ...), '' for other errors */
  reason = '';

  /** a failed search or a campaign that could not be made, shown in step 3 */
  campaignError = '';

  /** the failed search may work at a second try */
  campaignRetry = false;

  /** text was typed and its answer is not there yet */
  searching = false;

  /** the text the list of campaigns answers, null while none was answered */
  answeredFor: string | null = null;

  /** the field was left or Enter pressed before the search answered: choose an exact match then */
  commitWanted = false;

  /** up to one more than shown */
  campaigns: PlatformCampaign[] = [];

  chosen: PlatformCampaign | null = null;

  linkType: LinkType = 'short';

  /** the type the person chose: back once ad placeholders no longer forbid it */
  wantedType: LinkType = 'short';

  /** the inline question before a new workspace campaign, and while it is made */
  confirmingCampaign = false;

  creatingCampaign = false;

  /** the inline question before creating the link, and while it is made */
  confirming = false;

  creating = false;

  /** the platform's preview of the link, '' while there is none */
  preview = '';

  /** the platform refuses the link as it is */
  previewErrors: PreviewError[] = [];

  previewWarnings: string[] = [];

  /** the preview answered for the values as they are now */
  previewAnswered = false;

  /** the preview could not be read (the link may be created all the same) */
  previewFailed = '';

  /**
   * the values (addressKey) and channel whose preview held an ad placeholder the form does not
   * show. Kept apart from the preview: the type it forces asks for a new preview, which must not
   * free the type again
   */
  placeholderFor: { address: string; channel: string } | null = null;

  /** the preview shows the values before the last change until the platform has answered */
  previewPending = false;

  created: Link | null = null;

  createdExisted = false;

  /** the last created link: it stays in sight when a value is changed after creating */
  lastCreated: Link | null = null;

  /** a failed create, shown next to its button */
  createError = '';

  disposed = false;

  stops: (() => void)[] = [];

  searchTimer = 0;

  searchSeq = 0;

  previewTimer = 0;

  previewSeq = 0;

  constructor(source: PlatformLinkSource) {
    this.source = source;
  }

  /** called on the reactive object, so the watchers and answers below change what is shown */
  start(): void {
    this.fitType();
    this.stops = [
      watch(() => this.usableTypes.join(), () => this.fitType()),
      watch(() => this.form.campaign, (value) => this.campaignChanged(value)),
      watch(() => this.previewKey, () => this.valuesChanged()),
      // a question that can no longer be answered with "Create" closes, whatever the reason
      watch(() => this.canCreate, (can) => {
        if (!can && !this.creating) {
          this.confirming = false;
        }
      }),
    ];
    this.load();
  }

  dispose(): void {
    this.disposed = true;
    this.stops.forEach((stop) => stop());
    this.stops = [];
    window.clearTimeout(this.searchTimer);
    window.clearTimeout(this.previewTimer);
  }

  get form(): LinkForm {
    return this.source.form();
  }

  /** the workspace has this website: the builder's own Save gives way, links are made there */
  get ready(): boolean {
    return !!this.convention;
  }

  get types(): LinkType[] {
    const features = this.source.features();
    const out: LinkType[] = ['link'];
    if (features.shortLinks) {
      out.push('short');
      if (features.qrCodes) {
        out.push('qr');
      }
    }
    return out;
  }

  /** the tiles of step 2 from the workspace */
  get tiles(): Template[] {
    return this.convention ? workspaceTiles(this.convention) : [];
  }

  /**
   * the link carries ad placeholders, in its values or in a parameter the platform's preview
   * added to them: the platform makes it a full link only
   */
  get placeholderOnly(): boolean {
    return this.placeholderInForm || this.placeholderAdded;
  }

  get placeholderInForm(): boolean {
    return PLACEHOLDER_FIELDS.some((f) => PLACEHOLDER.test(`${this.form[f] || ''}`));
  }

  /** empties the fields that hold one */
  removePlaceholders(): void {
    PLACEHOLDER_FIELDS.filter((f) => PLACEHOLDER.test(`${this.form[f] || ''}`)).forEach((f) => {
      this.form[f] = '';
    });
  }

  /**
   * the platform added one for these values, or for this channel's last ones while it is asked
   * again: so the type does not jump with every change
   */
  get placeholderAdded(): boolean {
    const known = this.placeholderFor;
    return !!known && (known.address === this.addressKey
      || (this.previewPending && known.channel === this.channel));
  }

  /** the types this link can have now */
  get usableTypes(): LinkType[] {
    return this.placeholderOnly ? ['link'] : this.types;
  }

  get passing(): boolean {
    return isPassing(this.reason);
  }

  /** the campaign field's text: the search, or the chosen campaign's value */
  get typed(): string {
    return `${this.form.campaign || ''}`.trim();
  }

  get shown(): PlatformCampaign[] {
    return this.campaigns.slice(0, SHOWN);
  }

  get more(): boolean {
    return this.campaigns.length > SHOWN;
  }

  /** the campaigns called exactly what is typed, by name or value, in any case */
  get exact(): PlatformCampaign[] {
    const q = this.typed.toLowerCase();
    return q === '' ? [] : this.campaigns.filter(
      (c) => c.name.toLowerCase() === q || c.parameter.toLowerCase() === q,
    );
  }

  /** a new campaign is offered once the search for this very text answered without one of it */
  get offersNew(): boolean {
    return this.typed !== '' && !this.chosen && !this.searching && this.answeredFor === this.typed
      && !this.exact.length;
  }

  /** the one line under the campaign field: what to do there, and what happens */
  get campaignHint(): string {
    if (this.creatingCampaign) {
      return tr('PlatformCampaignCreating');
    }
    if (this.chosen) {
      return tr('PlatformLinkChosen', this.chosen.name);
    }
    if (this.campaignError) {
      return '';
    }
    if (this.typed === '') {
      return this.answeredFor === '' && !this.campaigns.length && this.website
        ? tr('PlatformLinkNoCampaigns', this.website.name) : tr('PlatformLinkCampaignHint');
    }
    if (this.searching || this.answeredFor !== this.typed) {
      return tr('PlatformLinkSearching');
    }
    if (!this.campaigns.length) {
      return tr('PlatformLinkNoMatch');
    }
    return tr(this.more && !this.exact.length ? 'PlatformLinkMore' : 'PlatformLinkChoose');
  }

  /**
   * list fields whose current value matches none of the workspace's list: a hint, the platform's
   * preview decides, and once it has accepted the value the hint is gone
   */
  get listFields(): PlatformField[] {
    if (!this.convention) {
      return [];
    }
    return this.convention.fields.filter((f) => f.type === 'list' && f.values.length
      && ['source', 'medium'].includes(f.key) && this.value(f.key) !== ''
      // an ad network's placeholder ({{site_source_name}}) is the platform's to judge
      && !/[{[]/.test(this.value(f.key))
      && !f.values.some((v) => fold(v.value) === fold(this.value(f.key)))
      && (!this.previewAnswered || this.previewErrors.some((e) => e.field === f.key)));
  }

  /** the preview's errors that no field explains already (step 2 does, with the allowed values) */
  get shownErrors(): PreviewError[] {
    return this.previewErrors.filter((e) => !this.notInList(e.field));
  }

  get targetOk(): boolean {
    return /^https?:\/\//i.test(this.form.targetUrl.trim());
  }

  /** all the platform needs for a link is there (and for its preview) */
  get complete(): boolean {
    return !!this.chosen && this.targetOk && this.form.source.trim() !== ''
      && this.form.medium.trim() !== '';
  }

  /** the platform refuses it; while it is asked, a value that matches no list waits for it */
  get refused(): boolean {
    return this.previewErrors.length > 0 || (this.previewPending && this.listFields.length > 0);
  }

  /** a preview that could not be read does not block, one with errors does */
  get canCreate(): boolean {
    return this.complete && this.source.blocked() === '' && !this.refused;
  }

  /** why Create is not possible yet, one reason at a time */
  get missing(): string {
    if (!this.targetOk) {
      return tr('PlatformLinkMissingTarget');
    }
    if (!this.chosen) {
      return tr('PlatformLinkMissingCampaign');
    }
    if (this.form.source.trim() === '' || this.form.medium.trim() === '') {
      return tr('PlatformLinkMissingSource');
    }
    return this.source.blocked() || (this.refused ? tr('PlatformLinkMissingFix') : '');
  }

  /** what a screen reader is told about "Your link" while there is no created link */
  get status(): string {
    if (this.creating) {
      return tr('PlatformLinkCreating');
    }
    if (this.previewFailed) {
      return this.previewFailed;
    }
    if (this.previewPending) {
      return '';
    }
    if (this.previewErrors.length) {
      return tr('PlatformLinkPreviewHasErrors', this.previewErrors.map((e) => e.text).join(' '));
    }
    return this.preview ? tr('PlatformLinkPreviewReady') : '';
  }

  /** the workspace tile the link is made for: a channel card or an ad network key */
  get channel(): string {
    const key = this.source.channelKey();
    return key !== '' && this.tiles.some((t) => t.key === key) ? key : '';
  }

  /** what the platform's preview depends on */
  get previewKey(): string {
    return JSON.stringify([this.addressKey, this.linkType]);
  }

  /** what the link's address depends on: all but the link type */
  get addressKey(): string {
    const f = this.form;
    return JSON.stringify([f.targetUrl, f.source, f.medium, f.content, f.keyword, f.placement,
      this.chosen ? this.chosen.id : '', this.channel]);
  }

  /** the list field of this key whose current value is not in the workspace's list, if any */
  notInList(key: string): PlatformField | null {
    return this.listFields.find((f) => f.key === key) || null;
  }

  value(key: string): string {
    const field = FORM_FIELDS[key];
    return field ? `${this.form[field] || ''}`.trim() : '';
  }

  /** resolves to true when the workspace has this website */
  load(): Promise<boolean> {
    this.loading = true;
    this.error = '';
    this.reason = '';
    return within(fetchPlatformConvention(this.source.idSite)).then((answer) => {
      if (this.disposed) {
        return false;
      }
      this.website = answer.website;
      this.convention = answer.convention;
      this.search();
      return true;
    }).catch((e: Error) => {
      const { reason, text } = explain(e, 'LoadFailed');
      this.reason = reason;
      this.error = text;
      return false;
    }).finally(() => {
      this.loading = false;
    });
  }

  /** step 3's value and the chosen campaign never disagree */
  campaignChanged(value: string): void {
    const typed = `${value || ''}`.trim();
    if (this.chosen && this.chosen.parameter !== typed) {
      this.chosen = null;
    }
    this.chooseSame(typed);
  }

  /** the one campaign of the list that has this value, if none is chosen yet */
  chooseSame(typed: string): void {
    if (this.chosen || !typed) {
      return;
    }
    const same = this.campaigns.filter((c) => c.parameter === typed);
    if (same.length === 1) {
      [this.chosen] = same;
      this.confirmingCampaign = false;
    }
  }

  /** Enter, or the field is left: the one campaign called exactly that, in any case */
  commit(): void {
    if (this.chosen || this.typed === '' || this.confirmingCampaign) {
      return;
    }
    if (this.answeredFor === this.typed) {
      this.chooseExact();
    } else if (this.searching) {
      if (this.searchTimer) {
        this.search();
      }
      this.commitWanted = true;
    }
  }

  chooseExact(): void {
    if (!this.chosen && this.exact.length === 1) {
      this.choose(this.exact[0]);
    }
  }

  valuesChanged(): void {
    this.created = null;
    this.createError = '';
    if (!this.creating) {
      this.confirming = false;
    }
    this.previewSoon();
  }

  /** the person typed in the campaign field */
  searchSoon(): void {
    this.endSearch();
    this.confirmingCampaign = false;
    this.campaignError = '';
    this.campaignRetry = false;
    this.searching = true;
    this.searchTimer = window.setTimeout(() => this.search(), SEARCH_PAUSE);
  }

  /** no search of earlier text answers any more (text typed, a campaign chosen, a new search) */
  endSearch(): void {
    window.clearTimeout(this.searchTimer);
    this.searchTimer = 0;
    this.searchSeq += 1;
    this.searching = false;
    this.commitWanted = false;
  }

  /** resolves to true when the list answers the field's text */
  search(): Promise<boolean> {
    this.endSearch();
    this.confirmingCampaign = false;
    this.searching = true;
    const seq = this.searchSeq;
    const asked = this.typed;
    const call = fetchPlatformCampaigns(this.source.idSite, asked, SHOWN + 1);
    return within(call).then((rows) => {
      if (this.disposed || seq !== this.searchSeq) {
        return false;
      }
      this.searching = false;
      this.campaigns = rows;
      this.answeredFor = asked;
      this.campaignError = '';
      this.campaignRetry = false;
      this.chooseSame(this.typed);
      if (this.commitWanted) {
        this.commitWanted = false;
        this.chooseExact();
      }
      return true;
    }).catch((e: Error) => {
      if (this.disposed || seq !== this.searchSeq) {
        return false;
      }
      const { reason, text } = explain(e, 'LoadFailed');
      this.searching = false;
      this.campaignError = text;
      this.campaignRetry = isPassing(reason);
      return false;
    });
  }

  askCampaign(open: boolean): void {
    this.confirmingCampaign = open;
  }

  askCreate(open: boolean): void {
    this.confirming = open;
  }

  /** the chosen type where the link allows it, else the full link */
  fitType(): void {
    this.linkType = this.usableTypes.includes(this.wantedType) ? this.wantedType : 'link';
  }

  setLinkType(type: string): void {
    this.linkType = type as LinkType;
    this.wantedType = type as LinkType;
  }

  /** choosing writes the campaign's value and does not search: the list stays as it was */
  choose(c: PlatformCampaign): void {
    this.endSearch();
    this.campaignError = '';
    this.campaignRetry = false;
    this.confirmingCampaign = false;
    this.chosen = c;
    this.source.setField('campaign', c.parameter);
  }

  /** the form was emptied ("New link"): all campaigns again */
  restart(): void {
    this.chosen = null;
    this.created = null;
    this.lastCreated = null;
    this.confirmingCampaign = false;
    this.search();
  }

  /** resolves to true when the campaign exists and is chosen */
  createCampaign(): Promise<boolean> {
    const name = this.typed;
    this.creatingCampaign = true;
    this.campaignError = '';
    this.campaignRetry = false;
    const call = addPlatformCampaign(this.source.idSite, name);
    return within(call, PATIENCE_WRITING).then((answer) => {
      if (this.disposed) {
        return false;
      }
      const others = this.campaigns.filter((c) => c.id !== answer.campaign.id);
      this.campaigns = [answer.campaign, ...others];
      // another text meanwhile: the campaign is in the list, the text stays
      if (this.typed !== name) {
        return false;
      }
      this.choose(answer.campaign);
      return true;
    }).catch((e: Error) => {
      this.campaignError = explain(e, 'PlatformCampaignNoAnswer').text;
      return false;
    }).finally(() => {
      this.creatingCampaign = false;
      this.confirmingCampaign = false;
    });
  }

  input(): PlatformLinkInput {
    const { form } = this;
    return {
      targetUrl: form.targetUrl.trim(),
      platformCampaignId: this.chosen ? this.chosen.id : '',
      source: form.source,
      medium: form.medium,
      content: form.content,
      keyword: form.keyword,
      channel: this.channel,
      placement: form.placement,
      shortLink: this.linkType !== 'link',
      dynamicQr: this.linkType === 'qr',
      note: form.note,
      startDate: form.startDate,
      endDate: form.endDate,
    };
  }

  /** the platform's preview after a pause, so "Your link" shows the link that gets created */
  previewSoon(pause = PREVIEW_PAUSE): void {
    window.clearTimeout(this.previewTimer);
    // an answer still on its way belongs to the values before this change
    this.previewSeq += 1;
    this.previewErrors = [];
    this.previewWarnings = [];
    this.previewFailed = '';
    this.previewAnswered = false;
    this.previewPending = this.complete;
    if (!this.complete) {
      this.preview = '';
      return;
    }
    const seq = this.previewSeq;
    this.previewTimer = window.setTimeout(() => {
      within(previewPlatformLink(this.source.idSite, this.input())).then((answer) => {
        if (this.disposed || seq !== this.previewSeq) {
          return;
        }
        this.previewPending = false;
        this.previewAnswered = true;
        this.preview = answer.url || '';
        // only the parameters the platform adds: braces in the target's own address do no harm
        // one the form shows is the person's to remove: only the platform's own is remembered
        this.placeholderFor = !this.placeholderInForm
          && (answer.params || []).some((p) => PLACEHOLDER.test(`${p.value || ''}`))
          ? { address: this.addressKey, channel: this.channel } : null;
        this.previewErrors = this.explainErrors(answer.errors || {});
        this.previewWarnings = answer.warnings || [];
      }).catch((e: Error) => {
        if (this.disposed || seq !== this.previewSeq) {
          return;
        }
        this.previewPending = false;
        this.preview = '';
        const { text } = explain(e, 'PlatformNoAnswer');
        this.previewFailed = `${tr('PreviewFailed')} ${text}`;
      });
    }, pause);
  }

  /** the platform's errors with the builder's own field names */
  explainErrors(errors: Record<string, string[] | string>): PreviewError[] {
    return Object.keys(errors).map((k) => {
      // a value's error comes as "values.source"
      const field = k.replace(/^values\./, '');
      const said = ([] as string[]).concat(errors[k] as string[]).join(' ');
      // another website's address: the platform's sentence ("... mark the target as external")
      // names controls the builder does not have
      if (field === 'target_url' && /extern/i.test(said) && this.source.foreignTarget()
        && this.website) {
        return { field, text: tr('PlatformLinkForeignTarget', this.website.name) };
      }
      const label = FIELD_LABELS[field] ? tr(FIELD_LABELS[field]) : field;
      return { field, text: tr('PlatformLinkFieldError', label, said) };
    });
  }

  create(): void {
    if (!this.canCreate || this.creating) {
      return;
    }
    this.creating = true;
    this.createError = '';
    this.created = null;
    const sent = this.previewKey;
    const call = addPlatformLink(this.source.idSite, this.input()).then((answer) => {
      // also when the answer comes after the limit: the link exists, so it is shown
      if (!this.disposed) {
        this.lastCreated = answer.link;
      }
      return answer;
    });
    within(call, PATIENCE_WRITING).then((answer) => {
      // other values meanwhile: the link exists, but it is not the one on the screen
      if (sent === this.previewKey) {
        this.created = answer.link;
        this.createdExisted = answer.existed;
      }
    }).catch((e: Error) => {
      const { reason, text } = explain(e, 'SaveFailed');
      this.createError = reason === 'no_answer' ? tr('PlatformLinkNoAnswer') : text;
    }).finally(() => {
      this.creating = false;
      this.confirming = false;
    });
  }
}

export function createPlatformLink(source: PlatformLinkSource): PlatformLink {
  const store = reactive(new PlatformLink(source)) as PlatformLink;
  store.start();
  return store;
}
