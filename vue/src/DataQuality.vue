<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Campaigns > Data quality: spelling variants Matomo counts apart, the ones someone counts together,
  and campaign values without a saved link, for the selected period
  (FeinwerkCampaignManager.getQualityIssues).
-->
<template>
  <div class="fwcmp-quality">
    <div class="fwcmp-hint fwcmp-quality__scope">{{ scopeText }}</div>
    <div v-if="segmentWaits" class="fwcmp-hint">{{ tr('SegmentNotProcessed') }}</div>
    <ActivityIndicator :loading="loading && !busy" />
    <Alert v-if="error" severity="danger">
      {{ error }}
      <button
        type="button"
        class="btn btn-outline fwcmp-retry"
        @click="open()"
      >{{ tr('Retry') }}</button>
    </Alert>
    <Alert v-if="failedElsewhere" severity="danger" role="alert">{{ failedElsewhere }}</Alert>

    <template v-if="issues">
      <dl class="fwcmp-quality__tiles">
        <div class="fwcmp-quality__tile">
          <dt>{{ tr('ExplainedShare') }}</dt>
          <dd class="fwcmp-quality__big">{{ explainedPercent }}</dd>
          <dd>{{ explainedText }}</dd>
        </div>
        <div class="fwcmp-quality__tile">
          <dt>{{ tr('UnexplainedTitle') }}</dt>
          <dd class="fwcmp-quality__big">{{ number(issues.counts.unexplainedApart) }}</dd>
          <dd>{{ countText(issues.counts.unexplainedApartVisits, 'OneVisit', 'VisitsCount') }}</dd>
        </div>
        <div class="fwcmp-quality__tile">
          <dt>{{ tr('VariantsTitle') }}</dt>
          <dd class="fwcmp-quality__big">{{ number(issues.counts.variants) }}</dd>
          <dd v-if="issues.counts.variants > 0">{{ tr('CountedApart') }}</dd>
        </div>
      </dl>

      <!-- nothing counted and nothing found: one neutral line instead of two that praise uncounted
        data; with a segment still to be processed its note above says it all -->
      <template v-if="nothingCounted">
        <div v-if="!segmentWaits" class="fwcmp-quality__none">
          {{ tr('QualityNothingCounted') }}
        </div>
      </template>
      <section v-else class="fwcmp-phase" :aria-label="tr('VariantsTitle')">
        <h3 class="fwcmp-step__title">
          {{ tr('VariantsTitle') }} ({{ issues.counts.variants }})
        </h3>
        <div class="fwcmp-hint fwcmp-quality__intro">
          {{ tr('VariantsIntro') }} {{ canWrite ? tr('VariantsIntroWrite') : '' }}
        </div>
        <!-- at the moment of need, once and dismissible: promotion, so admins only -->
        <div
          v-if="issues.variants.length && promoteUrl && !hintHidden"
          class="fwcmp-notice fwcmp-quality__hint"
        >
          {{ tr('HintQualityConvention') }}
          <a :href="promoteUrl">{{ tr('BenefitsOpen') }}</a>
          <button
            type="button"
            class="fwcmp-linkbutton"
            @click="hideHint"
          >{{ tr('HintDismiss') }}</button>
        </div>
        <div v-if="!issues.variants.length" class="fwcmp-quality__none">
          {{ tr('VariantsNone') }}
        </div>
        <ul v-if="variantItems.length" class="fwcmp-cards">
          <template v-for="{ key, group } in variantItems" :key="key">
          <UndoNote
            v-if="!group"
            :text="notice ? notice.text : ''"
            :undo-label="tr('Undo')"
            :busy="busy !== ''"
            :saving="busy === 'notice'"
            :failed="failedAt('notice')"
            @undo="undoLast"
          />
          <li
            v-else
            class="fwcmp-card"
            :class="{ 'is-named': named === key }"
            :tabindex="named === key ? -1 : undefined"
          >
            <ul class="fwcmp-variants">
              <li
                v-for="v in group.values"
                :key="v.value"
                :class="{ 'is-suggested': v.value === group.suggested }"
              >
                <code class="fwcmp-variants__value">{{ v.value }}</code>
                <span
                  v-if="v.value === group.suggested && !group.maybeDistinct"
                  class="fwcmp-badge fwcmp-badge--live"
                >{{ tr('Recommended') }}</span>
                <span v-if="v.archived" class="fwcmp-badge">
                  {{ tr('CampaignPhase_archived') }}
                </span>
                <span class="fwcmp-variants__numbers">
                  {{ countText(v.visits, 'OneVisit', 'VisitsCount') }}<template
                    v-if="v.savedLinks > 0"
                  >, <a :href="listUrl(v.value)">{{ linksText(v.savedLinks) }}</a></template>
                </span>
              </li>
            </ul>
            <!-- why this spelling -->
            <div class="fwcmp-hint fwcmp-variants__why">
              {{ whyRecommended(group) }}
              {{ group.maybeDistinct && canWrite && furtherOf(group).length > 0
                ? tr('TogetherUnder', group.suggested) : '' }}
            </div>
            <div class="fwcmp-card__actions">
              <button
                v-if="canWrite && furtherOf(group).length > 0"
                type="button"
                class="fwcmp-action"
                :aria-disabled="busy ? 'true' : 'false'"
                :aria-label="tr('CountTogetherOf', group.suggested)"
                @click="countTogether(group)"
              >{{ tr('CountTogether') }}</button>
              <button
                type="button"
                class="fwcmp-action"
                :aria-label="tr('NewLinkFor', group.suggested)"
                @click="openBuilder(group.suggested)"
              >{{ tr('NewLink') }}</button>
            </div>
            <ActivityIndicator :loading="busy === key" />
            <div
              v-if="failedAt(key)"
              class="fwcmp-msg fwcmp-msg--error"
              role="alert"
            >{{ failedAt(key) }}</div>
          </li>
          </template>
        </ul>
      </section>

      <!-- what someone counts together: every spelling with its own numbers, and the way back -->
      <section
        v-if="togetherItems.length"
        class="fwcmp-phase fwcmp-together"
        :aria-label="tr('TogetherTitle')"
      >
        <h3 class="fwcmp-step__title">
          {{ tr('TogetherTitle') }} ({{ issues.counts.together }})
        </h3>
        <div class="fwcmp-hint fwcmp-quality__intro">{{ tr('TogetherIntro') }}</div>
        <ul class="fwcmp-cards">
          <template v-for="{ key, group } in togetherItems" :key="key">
          <UndoNote
            v-if="!group"
            :text="notice ? notice.text : ''"
            :undo-label="tr('Undo')"
            :busy="busy !== ''"
            :saving="busy === 'notice'"
            :failed="failedAt('notice')"
            @undo="undoLast"
          />
          <li
            v-else
            class="fwcmp-card"
            :class="{ 'is-named': named === key }"
            :tabindex="named === key ? -1 : undefined"
          >
            <div class="fwcmp-card__head">
              <h4 class="fwcmp-card__name">
                <a :href="campaignPageUrl(group.campaign)">{{ group.campaign }}</a>
              </h4>
              <span class="fwcmp-variants__numbers">
                {{ countText(group.visits, 'OneVisit', 'VisitsCount') }}
              </span>
            </div>
            <ul class="fwcmp-variants">
              <li v-for="(v, i) in group.values" :key="v.value">
                <code class="fwcmp-variants__value">{{ v.value }}</code>
                <span class="fwcmp-variants__numbers">
                  {{ countText(v.visits, 'OneVisit', 'VisitsCount') }}<template
                    v-if="v.savedLinks > 0"
                  >, <a :href="listUrl(v.value)">{{ linksText(v.savedLinks) }}</a></template>
                </span>
                <button
                  v-if="canWrite && i > 0"
                  type="button"
                  class="fwcmp-linkbutton"
                  :aria-disabled="busy ? 'true' : 'false'"
                  :aria-label="tr('CountSeparatelyOf', v.value)"
                  @click="countSeparately(group.campaign, v.value)"
                >{{ tr('CountSeparately') }}</button>
              </li>
            </ul>
            <ActivityIndicator :loading="busy === key" />
            <div
              v-if="failedAt(key)"
              class="fwcmp-msg fwcmp-msg--error"
              role="alert"
            >{{ failedAt(key) }}</div>
          </li>
          </template>
        </ul>
      </section>

      <section v-if="!nothingCounted" class="fwcmp-phase" :aria-label="tr('UnexplainedTitle')">
        <h3 class="fwcmp-step__title">
          {{ tr('UnexplainedTitle') }} ({{ issues.counts.unexplainedApart }})
        </h3>
        <div class="fwcmp-hint fwcmp-quality__intro">{{ tr('UnexplainedIntro') }}</div>
        <div v-if="!issues.counts.unexplainedApart" class="fwcmp-quality__none">
          {{ tr(issues.counts.unexplained > 0 ? 'UnexplainedNoneElse' : 'UnexplainedNone') }}
        </div>
        <!-- values of a variant group stand in their group above, not again here -->
        <ul v-else class="fwcmp-cards">
          <li v-for="row in unexplainedRows" :key="row.value" class="fwcmp-card">
            <div class="fwcmp-card__head">
              <code class="fwcmp-variants__value">{{ row.value }}</code>
            </div>
            <div class="fwcmp-card__meta">
              {{ countText(row.visits, 'OneVisit', 'VisitsCount') }},
              {{ countText(row.conversions, 'OneConversion', 'ConversionsCount') }}
            </div>
            <div v-if="row.spellings.length" class="fwcmp-card__meta fwcmp-spellings">
              {{ countsAlso(row.spellings, tr) }}
            </div>
            <div class="fwcmp-card__actions">
              <button
                type="button"
                class="fwcmp-action"
                :aria-label="tr('NewLinkFor', row.value)"
                @click="openBuilder(row.value)"
              >{{ tr('NewLink') }}</button>
              <a
                class="fwcmp-action"
                :href="analyseUrl(row.value, row.spellings)"
                :aria-label="tr('AnalyseInMatomoOf', row.value)"
              >{{ tr('AnalyseInMatomo') }}</a>
            </div>
          </li>
        </ul>
        <div v-if="hiddenUnexplained > 0" class="fwcmp-hint">
          {{ tr('UnexplainedMore', `${hiddenUnexplained}`, number(hiddenVisits)) }}
        </div>
      </section>
    </template>

    <FeedbackBar
      v-if="feedback"
      class="fwcmp-page-feedback"
      :id-site="idSite"
      topic="data_quality"
      :question="tr('FeedbackQuestion_data_quality')"
      :feedback="feedback"
    />
    <PromoLine
      :promo="promo"
      :dismiss-label="tr('PromoDismiss')"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, nextTick, PropType } from 'vue';
import {
  ActivityIndicator,
  Alert,
  MatomoUrl,
  translate,
} from 'CoreHome';
import { fetchConnectionStatus, fetchQualityIssues, QualityIssues } from './api';
import { campaignPageUrl, takeNamedValue } from './campaignPage';
import FeedbackBar, { FeedbackSettings } from './FeedbackBar.vue';
import PromoLine, { PromoVariables } from './PromoLine.vue';
import { PATIENCE_WRITING, within } from './platformLink';
import scopeText from './scope';
import {
  countingTogether,
  furtherOf,
  isDone,
  saidBy,
  SpellingChange,
  wayBack,
  writeChange,
} from './spellingChange';
import { campaignSegment, countsAlso, sameSpelling } from './spellings';
import UndoNote from './UndoNote.vue';

const PREFIX = 'FeinwerkCampaignManager_';
const CATEGORY = 'FeinwerkCampaignManager_Campaigns';

function lang(): string | undefined {
  return document.documentElement.lang || undefined;
}

type Variant = QualityIssues['variants'][number];
type Together = QualityIssues['together'][number];
type Section = 'variants' | 'together';

let notices = 0;

interface State {
  /** a newer load of this page wins over a slower older one */
  loads: number;
  issues: QualityIssues | null;
  /** the findings were read after the last change */
  fresh: boolean;
  loading: boolean;
  error: string;
  /** the card or note ("notice") whose change is on its way, until the page has read the findings
   * again: no second one meanwhile */
  busy: string;
  /** the last change, with what undoes it, in the place of the card it changed */
  notice: {
    text: string; key: string; section: Section; at: number; undo: SpellingChange;
  } | null;
  /** a change that failed, at the card with this key ("notice": the way back failed) */
  failed: { key: string; text: string } | null;
  /** the spelling the address named, until its card is open */
  wanted: string;
  /** that card, until the page changes something */
  named: string;
  /** where "What does the connection add?" leads: the admin page or the platform's page */
  promoteUrl: string;
  hintHidden: boolean;
}

/** the hint's dismissal, per browser (a convenience, never needed for the page to work) */
const HINT_KEY = 'fwcmp-hint-quality-convention';

function hintDismissed(): boolean {
  try {
    return window.localStorage.getItem(HINT_KEY) === '1';
  } catch (e) {
    return false;
  }
}

export default defineComponent({
  props: {
    idSite: { type: Number, required: true },
    canWrite: { type: Boolean, default: false },
    /** Matomo archives a segment on request; otherwise a chosen segment waits for its run */
    segmentReports: { type: Boolean, default: false },
    /** the feedback row at the end of the page (Feinwerk kit); null in Widgetize embeds */
    feedback: { type: Object as PropType<FeedbackSettings | null>, default: null },
    /** the kit's tip line after the feedback row (Promo\PromoLine); null: none */
    promo: { type: Object as PropType<PromoVariables | null>, default: null },
  },
  components: {
    ActivityIndicator,
    Alert,
    FeedbackBar,
    PromoLine,
    UndoNote,
  },
  data(): State {
    return {
      loads: 0,
      issues: null,
      fresh: false,
      loading: false,
      error: '',
      busy: '',
      notice: null,
      failed: null,
      wanted: takeNamedValue(),
      named: '',
      promoteUrl: '',
      hintHidden: hintDismissed(),
    };
  },
  created() {
    this.open();
    fetchConnectionStatus().then((status) => {
      if (status.promote) {
        this.promoteUrl = status.connectUrl || status.moreUrl || '';
      }
    }).catch(() => undefined);
  },
  computed: {
    /** a change that failed and whose card or note is gone, for example changed by someone else */
    failedElsewhere(): string {
      const { failed } = this;
      const items = [...this.variantItems, ...this.togetherItems];
      const shown = !!failed && items.some((item) => (
        item.group ? item.key === failed.key : failed.key === 'notice'));
      return failed && !shown ? failed.text : '';
    },
    period(): string {
      return `${MatomoUrl.parsed.value.period || 'day'}`;
    },
    date(): string {
      return `${MatomoUrl.parsed.value.date || 'today'}`;
    },
    segment(): string {
      return `${MatomoUrl.parsed.value.segment || ''}`;
    },
    scopeText(): string {
      return scopeText(this.tr);
    },
    /** no campaign visit in the period and no finding (saved links form variants without visits) */
    nothingCounted(): boolean {
      return !!this.issues && this.issues.counts.campaignVisits === 0
        && !(this.notice && this.notice.section === 'variants')
        && this.issues.variants.length === 0 && this.unexplainedRows.length === 0;
    },
    /** a segment is chosen that Matomo only processes in its archiving run */
    segmentWaits(): boolean {
      return !this.segmentReports && this.segment !== '';
    },
    /** share of the period's campaign visits whose value has a saved link or campaign details */
    explainedPercent(): string {
      if (!this.issues || this.issues.counts.campaignVisits === 0) {
        return '-';
      }
      const { campaignVisits, unexplainedVisits } = this.issues.counts;
      return new Intl.NumberFormat(lang(), { style: 'percent', maximumFractionDigits: 0 })
        .format((campaignVisits - unexplainedVisits) / campaignVisits);
    },
    explainedText(): string {
      if (!this.issues) {
        return '';
      }
      const { campaignVisits, unexplainedVisits } = this.issues.counts;
      return this.tr(
        'ExplainedShareDetail',
        this.number(campaignVisits),
        this.number(campaignVisits - unexplainedVisits),
      );
    },
    /** the unexplained values that are no spelling variant (those stand in their group) */
    unexplainedRows(): QualityIssues['unexplained'] {
      return this.issues ? this.issues.unexplained.filter((r) => !this.inGroups[r.value]) : [];
    },
    variantItems(): { key: string; group: Variant | null }[] {
      return this.withNotice('variants', (this.issues ? this.issues.variants : []).map(
        (group) => ({ key: `variants:${group.suggested}`, group }),
      ));
    },
    togetherItems(): { key: string; group: Together | null }[] {
      return this.withNotice('together', (this.issues ? this.issues.together : []).map(
        (group) => ({ key: `together:${group.campaign}`, group }),
      ));
    },
    inGroups(): Record<string, boolean> {
      // no prototype: a visitor's campaign value can be "constructor"
      const out: Record<string, boolean> = Object.create(null);
      (this.issues ? this.issues.variants : []).forEach((g) => g.values.forEach((v) => {
        out[v.value] = true;
      }));
      return out;
    },
    /** values of the list beyond the 50 the API answers, variant groups' values not counted */
    hiddenUnexplained(): number {
      return this.issues
        ? Math.max(0, this.issues.counts.unexplainedApart - this.unexplainedRows.length) : 0;
    },
    hiddenVisits(): number {
      if (!this.issues) {
        return 0;
      }
      const shown = this.unexplainedRows.reduce((sum, r) => sum + r.visits, 0);
      return Math.max(0, this.issues.counts.unexplainedApartVisits - shown);
    },
  },
  methods: {
    countsAlso,
    campaignPageUrl,
    furtherOf,
    /** the rule of getQualityIssues: the planned campaign, else most saved links, then visits */
    whyRecommended(group: QualityIssues['variants'][number]): string {
      // every value with its own saved links: maybe distinct campaigns, none recommended
      if (group.maybeDistinct) {
        return this.tr('VariantsMaybeDistinct');
      }
      return this.tr({
        campaign: 'RecommendedWhyCampaign',
        together: 'RecommendedWhyTogether',
        links: 'RecommendedWhyLinks',
        visits: 'RecommendedWhyVisits',
      }[group.reason]);
    },
    /** a list's cards, with the note about the last change where the changed one stood */
    withNotice<T extends { key: string; group: unknown }>(
      section: Section,
      items: T[],
    ): (T | { key: string; group: null })[] {
      const { notice } = this;
      if (!notice || notice.section !== section) {
        return items;
      }
      const out: (T | { key: string; group: null })[] = [...items];
      out.splice(notice.at, 0, { key: notice.key, group: null });
      return out;
    },
    open() {
      this.load().then(() => this.openNamed());
    },
    /** opens the page at the card with the spelling the address named; unknown: as without it */
    openNamed() {
      const { wanted } = this;
      if (!wanted || !this.issues) {
        return;
      }
      this.wanted = '';
      // a campaign can stand in both lists: what is still open comes first
      const item = [...this.variantItems, ...this.togetherItems].find(({ group }) => !!group
        && (group.values as { value: string }[]).some((v) => sameSpelling(v.value, wanted)));
      if (!item) {
        return;
      }
      this.named = item.key;
      nextTick(() => {
        const card = (this.$el as HTMLElement).querySelector<HTMLElement>('.fwcmp-card.is-named');
        if (card) {
          card.scrollIntoView({ block: 'center' });
          card.focus({ preventScroll: true });
        }
      });
    },
    failedAt(key: string): string {
      return this.failed && this.failed.key === key ? this.failed.text : '';
    },
    countTogether(group: Variant) {
      this.change(countingTogether(group), `variants:${group.suggested}`, 'variants');
    },
    countSeparately(campaign: string, spelling: string) {
      this.change({
        campaign, spellings: [spelling], together: false, brought: [],
      }, `together:${campaign}`, 'together');
    },
    undoLast() {
      if (this.notice) {
        this.change(this.notice.undo, 'notice', this.notice.section);
      }
    },
    /** makes the change, reads the findings again and says so where the changed card stood */
    change(c: SpellingChange, key: string, section: Section) {
      if (this.busy) {
        return;
      }
      this.busy = key;
      this.failed = null;
      this.named = '';
      const items = section === 'variants' ? this.variantItems : this.togetherItems;
      const noteAt = items.findIndex((item) => !item.group);
      const cardAt = key === 'notice' ? noteAt : items.findIndex((item) => item.key === key);
      // the note about the change before goes
      const at = Math.max(0, noteAt >= 0 && noteAt < cardAt ? cardAt - 1 : cardAt);
      const now = this.issues ? this.issues.together : [];
      const undo = wayBack(c, now);
      // only a list read after the last change can tell what still counts together
      const written = writeChange(this.idSite, c, this.issues && this.fresh ? now : null);
      this.fresh = false;
      written.then(
        () => '',
        (e: Error) => saidBy(e) || this.tr('SpellingsFailed'),
      ).then((failure) => this.load(PATIENCE_WRITING).then(() => {
        this.busy = '';
        // an answer can get lost: what counts together now decides
        const done = this.fresh && !!this.issues && isDone(c, this.issues.together);
        if (failure && !done) {
          this.failed = { key, text: failure };
          return;
        }
        notices += 1;
        this.notice = {
          text: this.changed(c),
          key: `notice:${notices}`,
          section,
          at,
          undo,
        };
      }));
    },
    changed(c: SpellingChange): string {
      if (c.together) {
        return this.tr('TogetherDone', c.campaign);
      }
      return this.tr(c.spellings.length === 1 ? 'SeparatelyDone' : 'SeparatelyDoneMany', c.spellings[0]);
    },
    hideHint() {
      this.hintHidden = true;
      try {
        window.localStorage.setItem(HINT_KEY, '1');
      } catch (e) {
        // hidden for this page view only
      }
    },
    tr(key: string, ...args: string[]): string {
      return translate(PREFIX + key, ...args);
    },
    /** @param limit give up after this many milliseconds (0: never) */
    load(limit = 0): Promise<void> {
      this.loads += 1;
      const current = this.loads;
      this.loading = true;
      this.error = '';
      const call = fetchQualityIssues(this.idSite, this.period, this.date, this.segment);
      return (limit > 0 ? within(call, limit) : call).then((issues) => {
        if (current === this.loads) {
          this.issues = issues;
          this.fresh = true;
        }
      }).catch((e: Error) => {
        if (current === this.loads) {
          this.error = saidBy(e) || this.tr('LoadFailed');
        }
      }).finally(() => {
        if (current === this.loads) {
          this.loading = false;
        }
      });
    },
    number(value: number): string {
      return new Intl.NumberFormat(lang()).format(value);
    },
    countText(n: number, one: string, many: string): string {
      return n === 1 ? this.tr(one) : this.tr(many, this.number(n));
    },
    linksText(n: number): string {
      return n === 1 ? this.tr('OneSavedLink') : this.tr('SavedLinksCount', this.number(n));
    },
    /** the saved links page, searched for the value */
    listUrl(value: string): string {
      return `#?${MatomoUrl.stringify({
        ...MatomoUrl.hashParsed.value,
        category: CATEGORY,
        subcategory: 'FeinwerkCampaignManager_Links',
        search: value,
      })}`;
    },
    /** Matomo's visitor log with the campaign value as segment (works without segment archiving) */
    analyseUrl(value: string, spellings: string[]): string {
      const segment = campaignSegment(value, spellings);
      const base = `idSite=${this.idSite}&period=${encodeURIComponent(this.period)}`
        + `&date=${encodeURIComponent(this.date)}`;
      return `?module=CoreHome&action=index&${base}#?${base}`
        + `&category=General_Visitors&subcategory=Live_VisitorLog&segment=${encodeURIComponent(segment)}`;
    },
    openBuilder(campaign: string) {
      MatomoUrl.updateHash({
        ...MatomoUrl.hashParsed.value,
        category: CATEGORY,
        subcategory: 'FeinwerkCampaignManager_LinkBuilder',
        idLink: null,
        campaign,
      });
    },
  },
});
</script>
