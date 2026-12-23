<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Campaigns > Links: the saved links of the website (FeinwerkCampaignManager.getLinks), with search,
  active and archived links, copy, edit (opens the builder with idLink) and archive or restore.
-->
<template>
  <div class="fwcmp-list">
    <div>
      <div v-if="!nothingYet" class="fwcmp-toolbar">
        <div class="fwcmp-col">
          <label class="fwcmp-label" for="fwcmp-search">{{ tr('Search') }}</label>
          <input
            id="fwcmp-search"
            v-model="search"
            class="fwcmp-input"
            type="search"
            autocomplete="off"
            :placeholder="tr('SearchPlaceholder')"
          />
        </div>
        <div class="fwcmp-col fwcmp-col--narrow">
          <label class="fwcmp-label" for="fwcmp-status">{{ tr('Show') }}</label>
          <select id="fwcmp-status" v-model="status" class="fwcmp-input browser-default">
            <option value="active">{{ tr('StatusActive') }}</option>
            <option value="archived">{{ tr('StatusArchived') }}</option>
            <option value="all">{{ tr('StatusAll') }}</option>
          </select>
        </div>
        <div class="fwcmp-toolbar__new">
          <button
            type="button"
            class="btn fwci-primary"
            @click="openBuilder(0)"
          >{{ tr('NewLink') }}</button>
        </div>
      </div>

      <ActivityIndicator :loading="loading" />
      <Alert v-if="actionError" severity="danger" role="alert">{{ actionError }}</Alert>
      <div v-if="notice" class="fwcmp-notice" role="status">
        {{ notice.text }}
        <button
          ref="undo"
          type="button"
          class="fwcmp-linkbutton"
          @click="undoArchive"
        >{{ tr('Undo') }}</button>
      </div>
      <Alert v-if="error" severity="danger">
        {{ error }}
        <button type="button" class="btn btn-outline fwcmp-retry" @click="load()">
          {{ tr('Retry') }}
        </button>
      </Alert>

      <div v-else-if="!loading && page && page.total === 0" class="fwcmp-empty">
        <template v-if="search || status !== 'active'">
          <p>{{ tr('NoLinksFound') }}</p>
          <!-- the way out of an empty filter -->
          <button type="button" class="btn btn-outline" @click="resetFilters">
            {{ tr('ResetFilters') }}
          </button>
        </template>
        <template v-else>
          <p>{{ tr('NoLinksYet') }}</p>
          <button
            type="button"
            class="btn fwci-primary"
            @click="openBuilder(0)"
          >{{ tr('OpenBuilder') }}</button>
        </template>
      </div>

      <div v-else-if="page">
        <!-- without a number in the list there is no period to name -->
        <div v-if="countsLinks" class="fwcmp-hint fwcmp-list__scope">{{ scopeText }}</div>
        <div v-if="countsLinks && segmentWaits" class="fwcmp-hint">
          {{ tr('ResultsSegmentNotProcessed') }}
        </div>
        <!-- as on a campaign's page: the campaign's total next to one link would read as the link's
          own number, so there is none. No number at all: first where the visits are, then how
          links get numbers -->
        <template v-if="!countsLinks">
          <div class="fwcmp-hint">
            {{ tr('ListCountedAtCampaign') }}
            <a :href="overviewUrl">{{ tr('CampaignsOverview') }}</a>,
            <a :href="campaignReportUrl">{{ tr('MatomoCampaignReport') }}</a>
          </div>
          <div class="fwcmp-hint fwcmp-list__perlink">
            {{ newLinksText }}
            <a
              v-if="!mcrActive && marketplaceUrl"
              :href="marketplaceUrl"
            >{{ tr('ChecklistMcrAction') }}</a>
          </div>
        </template>
        <PerLinkHint
          v-else-if="linksWithout"
          class="fwcmp-list__perlink"
          :mcr-active="mcrActive"
          :marketplace-url="marketplaceUrl"
          :without="linksWithout"
          :total="page.links.length"
          :paged="page.total > page.links.length"
        />
        <div
          v-if="resultsFailed"
          class="fwcmp-msg fwcmp-msg--warning fwcmp-list__failed"
          role="status"
        >
          {{ tr('ResultsUnavailable') }}
          <button type="button" class="btn btn-outline" @click="retryResults">
            {{ tr('Retry') }}
          </button>
        </div>
        <!-- only the table: its scroll box reaches past the text to the edges of the card -->
        <div class="fwcmp-tablewrap">
          <table v-content-table class="entityTable dataTable fwcmp-table">
            <thead>
              <tr>
                <th>{{ tr('FieldCampaign') }}</th>
                <th>{{ tr('SourceMedium') }}</th>
                <th>{{ tr('FieldTargetUrl') }}</th>
                <template v-if="countsLinks">
                  <th class="fwcmp-table__num">{{ tr('Visits') }}</th>
                  <th class="fwcmp-table__num">{{ tr('Conversions') }}</th>
                </template>
                <th class="fwcmp-table__actions">{{ tr('Actions') }}</th>
              </tr>
            </thead>
            <tbody>
              <template v-for="link in page.links" :key="link.idLink">
              <tr :class="{ 'is-archived': link.archived }">
                <td class="fwcmp-table__main">
                  <!-- the campaign's own numbers are one click away -->
                  <a
                    class="fwcmp-table__campaign"
                    :href="campaignPageUrl(link.values.campaign)"
                  >{{ link.values.campaign }}</a>
                  <span
                    v-if="link.archived"
                    class="fwcmp-badge"
                  >{{ tr('StatusArchivedOne') }}</span>
                  <span
                    v-else
                    :class="`fwcmp-badge fwcmp-badge--${link.status}`"
                    :title="link.liveReason ? tr(`LiveReason_${link.liveReason}`) : ''"
                  >{{ statusText(link) }}<span
                    v-if="link.liveReason"
                    class="fwcmp-sr-only"
                  >, {{ tr(`LiveReason_${link.liveReason}`) }}</span></span>
                  <span
                    v-if="details(link)"
                    class="fwcmp-table__note"
                    :title="details(link)"
                  >{{ details(link) }}</span>
                  <span
                    v-if="link.note"
                    class="fwcmp-table__note"
                    :title="link.note"
                  >{{ link.note }}</span>
                  <!-- made in Feinwerk Campaigns: its short link as a pill under the name;
                       QR code and the link there sit with the actions -->
                  <code
                    v-if="link.platform && link.platform.shortUrl"
                    class="fwcmp-shortpill"
                    :title="link.platform.shortUrl"
                  >{{ shortPill(link.platform.shortUrl) }}</code>
                  <span class="fwcmp-table__by" :title="dateTime(link.updatedAt)">
                    {{ date(link.updatedAt) }} · {{ link.updatedBy }}
                  </span>
                </td>
                <td class="fwcmp-table__sm">{{ sourceMedium(link) }}</td>
                <td class="fwcmp-table__target">
                  <span :title="link.url">{{ shortTarget(link.targetUrl) }}</span>
                </td>
                <template v-if="countsLinks">
                <td class="fwcmp-table__num" :class="{ 'is-none': campaignOnly(link) }">
                  <span class="fwcmp-table__numlabel">{{ tr('Visits') }}</span>
                  <!-- counted only with the campaign: the line above says why -->
                  <template v-if="campaignOnly(link)"><span aria-hidden="true">-</span><span
                    class="fwcmp-sr-only"
                  >{{ tr('LastVisitNotPerLink') }}</span></template>
                  <template v-else-if="resultOf(link)">
                    <span class="fwcmp-table__count">{{ count(link, 'visits') }}</span>
                    <span
                      v-if="basisShort(link)"
                      class="fwcmp-table__basis"
                      :title="basisText(link)"
                    >{{ basisShort(link) }}<span
                      class="fwcmp-sr-only"
                    >: {{ basisText(link) }}</span></span>
                  </template>
                  <span
                    v-else-if="resultsFailed"
                    :title="tr('ResultsUnavailable')"
                  >-<span class="fwcmp-sr-only">{{ tr('ResultsUnavailable') }}</span></span>
                  <span v-else class="fwcmp-table__loading" aria-hidden="true">…</span>
                </td>
                <td class="fwcmp-table__num" :class="{ 'is-none': campaignOnly(link) }">
                  <span class="fwcmp-table__numlabel">{{ tr('Conversions') }}</span>
                  <template v-if="campaignOnly(link)"><span aria-hidden="true">-</span><span
                    class="fwcmp-sr-only"
                  >{{ tr('LastVisitNotPerLink') }}</span></template>
                  <span v-else-if="resultOf(link)" class="fwcmp-table__count">
                    {{ count(link, 'conversions') }}
                  </span>
                  <span v-else-if="resultsFailed">-</span>
                  <span v-else class="fwcmp-table__loading" aria-hidden="true">…</span>
                </td>
                </template>
                <td class="fwcmp-table__actions">
                  <button
                    type="button"
                    class="fwcmp-action"
                    :title="copyFailed === link.idLink ? tr('CopyFailed') : copyTitle(link)"
                    :aria-label="tr('CopyLinkOf', link.values.campaign)"
                    @click="copy(link)"
                  >{{ copyLabel(link) }}</button>
                  <button
                    v-if="canWrite"
                    type="button"
                    class="fwcmp-action"
                    :aria-label="tr('EditLinkOf', link.values.campaign)"
                    @click="openBuilder(link.idLink)"
                  >{{ tr('Edit') }}</button>
                  <a
                    v-if="link.platform && link.platform.qrUrl"
                    class="fwcmp-action fwcmp-action--icon"
                    :href="`${link.platform.qrUrl}&format=svg`"
                    download
                    :title="tr('PlatformLinkQrOf', link.values.campaign)"
                    :aria-label="tr('PlatformLinkQrOf', link.values.campaign)"
                  ><span class="icon-download" aria-hidden="true" /> QR</a>
                  <a
                    v-if="link.platform && link.platform.appUrl"
                    class="fwcmp-action fwcmp-action--icon"
                    :href="link.platform.appUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    :title="tr('PlatformOpenLink')"
                    :aria-label="tr('PlatformOpenLinkOf', link.values.campaign)"
                  ><span class="icon-outlink" aria-hidden="true" /></a>
                  <button
                    v-if="canWrite"
                    type="button"
                    class="fwcmp-action"
                    :disabled="busy === link.idLink"
                    :aria-label="archiveLabel(link)"
                    @click="toggleArchived(link)"
                  >{{ link.archived ? tr('Restore') : tr('Archive') }}</button>
                </td>
              </tr>
              <!-- after copying a draft: an offer to mark it live, confirmed,
                   under its row, also on a phone -->
              <tr v-if="sent && sent.idLink === link.idLink" class="fwcmp-sentrow">
                <td colspan="7">
                  <div class="fwcmp-notice" role="status">
                      <template v-if="!sent.confirming">
                        {{ tr('SentHint') }} <strong>{{ sent.label }}</strong>
                        <button
                          type="button"
                          class="fwcmp-linkbutton"
                          @click="confirmSent"
                        >{{ tr('MarkLive') }}</button>
                        <button
                          type="button"
                          class="fwcmp-linkbutton"
                          @click="sent = null"
                        >{{ tr('Close') }}</button>
                      </template>
                      <template v-else>
                        {{ tr('MarkLiveConfirm') }}
                        <button
                          type="button"
                          class="btn fwci-primary"
                          :disabled="busy === sent.idLink"
                          @click="markLive(sent.idLink)"
                        >{{ tr('MarkLiveYes') }}</button>
                        <!-- the step cannot be undone: the focus goes to Cancel -->
                        <button
                          ref="sentCancel"
                          type="button"
                          class="btn btn-outline"
                          @click="sent = null"
                        >{{ tr('Cancel') }}</button>
                      </template>
        </div>
                </td>
              </tr>
              </template>
            </tbody>
          </table>
        </div>
        <div v-if="page.total > limit" class="fwcmp-pager">
          <span>{{ tr('Showing', `${page.offset + 1}`, `${lastShown}`, `${page.total}`) }}</span>
          <button
            type="button"
            class="btn btn-outline"
            :disabled="page.offset === 0"
            @click="goTo(page.offset - limit)"
          >{{ tr('Previous') }}</button>
          <button
            type="button"
            class="btn btn-outline"
            :disabled="lastShown >= page.total"
            @click="goTo(page.offset + limit)"
          >{{ tr('Next') }}</button>
        </div>
        <div v-if="countsLinks" class="fwcmp-hint">
          {{ tr('ResultsWhere') }}
          <a :href="overviewUrl">{{ tr('CampaignsOverview') }}</a>,
          <a :href="campaignReportUrl">{{ tr('MatomoCampaignReport') }}</a>
        </div>
      </div>
      <FeedbackBar
        v-if="feedback"
        class="fwcmp-page-feedback"
        :id-site="idSite"
        topic="saved_links"
        :question="tr('FeedbackQuestion_saved_links')"
        :feedback="feedback"
      />
      <PromoLine
        :promo="promo"
        :dismiss-label="tr('PromoDismiss')"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import {
  ActivityIndicator,
  Alert,
  ContentTable,
  MatomoUrl,
  translate,
} from 'CoreHome';
import {
  archiveLink,
  fetchLinkResults,
  markLinkLive,
  fetchLinks,
  Link,
  LinkPage,
  LinkResult,
} from './api';
import { campaignPageUrl } from './campaignPage';
import copyText from './clipboard';
import countedWithCampaign from './linkBasis';
import FeedbackBar, { FeedbackSettings } from './FeedbackBar.vue';
import PerLinkHint from './PerLinkHint.vue';
import PromoLine, { PromoVariables } from './PromoLine.vue';
import plainText from './plainText';
import scopeText from './scope';
import shortDay from './shortDay';

const PREFIX = 'FeinwerkCampaignManager_';

function lang(): string | undefined {
  return document.documentElement.lang || undefined;
}
const LIMIT = 50;

interface State {
  /** a newer load of this page wins over a slower older one */
  loads: number;
  search: string;
  status: string;
  page: LinkPage | null;
  loading: boolean;
  error: string;
  busy: number;
  copied: number;
  copyFailed: number;
  actionError: string;
  notice: { text: string, idLink: number, archived: boolean } | null;
  /** a draft was copied: "Link verschickt? Als live markieren" */
  sent: { idLink: number, label: string, confirming: boolean } | null;
  timer: number | null;
  /** numbers of the shown page by idLink; null while loading or after a failure */
  results: Record<number, LinkResult> | null;
  resultsFailed: boolean;
}

export default defineComponent({
  props: {
    idSite: { type: Number, required: true },
    canWrite: { type: Boolean, default: false },
    /** whether Matomo archives a segment on request; otherwise its numbers wait for archiving */
    segmentReports: { type: Boolean, default: false },
    /** Marketing Campaigns Reporting is active: it counts links with a link ID one by one */
    mcrActive: { type: Boolean, default: false },
    /** its page in Matomo's Marketplace for super users ('' for everyone else) */
    marketplaceUrl: { type: String, default: '' },
    /** the feedback row at the end of the page (Feinwerk kit); null in Widgetize embeds */
    feedback: { type: Object as PropType<FeedbackSettings | null>, default: null },
    /** the kit's tip line after the feedback row (Promo\PromoLine); null: none */
    promo: { type: Object as PropType<PromoVariables | null>, default: null },
  },
  components: {
    ActivityIndicator,
    Alert,
    FeedbackBar,
    PerLinkHint,
    PromoLine,
  },
  directives: {
    ContentTable,
  },
  data(): State {
    const hash = MatomoUrl.hashParsed.value;
    const status = `${hash.status || ''}`;
    return {
      loads: 0,
      // kept in the hash, so a link (data quality page) or a reload opens the same list
      search: typeof hash.search === 'string' ? hash.search : '',
      status: ['active', 'archived', 'all'].includes(status) ? status : 'active',
      page: null,
      loading: false,
      error: '',
      busy: 0,
      copied: 0,
      copyFailed: 0,
      actionError: '',
      notice: null,
      sent: null,
      timer: null,
      results: null,
      resultsFailed: false,
    };
  },
  created() {
    this.load();
  },
  beforeUnmount() {
    if (this.timer) {
      window.clearTimeout(this.timer);
    }
  },
  watch: {
    search() {
      if (this.timer) {
        window.clearTimeout(this.timer);
      }
      this.timer = window.setTimeout(() => {
        this.keepFilters();
        this.load(0);
      }, 300);
    },
    status() {
      this.notice = null;
      this.keepFilters();
      this.load(0);
    },
  },
  computed: {
    overviewUrl(): string {
      return this.pageUrl('FeinwerkCampaignManager_Campaigns', 'FeinwerkCampaignManager_Overview');
    },
    /** Matomo's campaign report (Marketing Campaigns Reporting uses the same page) */
    campaignReportUrl(): string {
      return this.pageUrl('Referrers_Referrers', 'Referrers_Campaigns');
    },
    limit(): number {
      return LIMIT;
    },
    /** a segment is chosen that Matomo only processes in its archiving run */
    segmentWaits(): boolean {
      return !this.segmentReports && `${MatomoUrl.parsed.value.segment || ''}` !== '';
    },
    scopeText(): string {
      return scopeText(this.tr);
    },
    /** links of the page shown that Matomo counts only with the whole campaign */
    linksWithout(): number {
      return this.page ? this.page.links.filter((l) => this.campaignOnly(l)).length : 0;
    },
    /** at least one link of the page shown is counted apart from its campaign */
    countsLinks(): boolean {
      return !!this.page && this.linksWithout < this.page.links.length;
    },
    /** how links get numbers of their own: links saved from now on, not the ones listed */
    newLinksText(): string {
      if (this.mcrActive) {
        return this.tr('ListNewLinksIds');
      }
      return this.marketplaceUrl
        ? this.tr('ListNewLinksPlugin')
        : `${this.tr('ListNewLinksPlugin')} ${this.tr('ChecklistMcrAskSuperUser')}`;
    },
    /** no link at all yet (not a search without hits): the empty state alone, no toolbar */
    nothingYet(): boolean {
      return !!this.page && this.page.total === 0 && this.search === '' && this.status === 'active'
        && !this.loading;
    },
    lastShown(): number {
      return this.page ? this.page.offset + this.page.links.length : 0;
    },
  },
  methods: {
    campaignPageUrl,
    /**
     * Matomo counts the link only with its whole campaign. Known from its values, as on the
     * server, so the columns stand before the numbers arrive.
     */
    campaignOnly(link: Link): boolean {
      const result = this.resultOf(link);
      return result ? result.basis === 'campaign' : countedWithCampaign(link, this.mcrActive);
    },
    resetFilters() {
      this.search = '';
      this.status = 'active';
    },
    /** a short link without its scheme, as a pill: "fw.ink/abc" */
    shortPill(url: string): string {
      return url.replace(/^https?:\/\//i, '');
    },
    tr(key: string, ...args: string[]): string {
      return translate(PREFIX + key, ...args);
    },
    load(offset?: number) {
      this.loading = true;
      this.error = '';
      this.actionError = '';
      let from = this.page ? this.page.offset : 0;
      if (typeof offset === 'number') {
        from = offset;
      }
      this.loads += 1;
      const current = this.loads;
      this.results = null;
      this.resultsFailed = false;
      fetchLinks(this.idSite, this.status, this.search, LIMIT, Math.max(0, from)).then((page) => {
        if (current !== this.loads) {
          return;
        }
        // the last page emptied (its last link archived here or elsewhere): show the page left
        const last = Math.floor(Math.max(0, page.total - 1) / LIMIT) * LIMIT;
        if (page.links.length === 0 && page.offset > last) {
          this.load(last);
          return;
        }
        this.page = page;
        this.loadResults(current, page);
      }).catch((e: Error) => {
        if (current === this.loads) {
          this.error = e && e.message ? plainText(e.message) : this.tr('LoadFailed');
        }
      }).finally(() => {
        if (current === this.loads) {
          this.loading = false;
        }
      });
    },
    /** the numbers come after the rows and fail soft: a dash, no error box */
    loadResults(current: number, page: LinkPage) {
      // nothing to ask for where Matomo counts no link of the page apart
      if (!page.links.some((l) => !countedWithCampaign(l, this.mcrActive))) {
        return;
      }
      const url = MatomoUrl.parsed.value;
      fetchLinkResults(
        this.idSite,
        `${url.period || 'day'}`,
        `${url.date || 'today'}`,
        `${url.segment || ''}`,
        this.status,
        this.search,
        LIMIT,
        page.offset,
      ).then((rows) => {
        if (current !== this.loads) {
          return;
        }
        const byLink: Record<number, LinkResult> = {};
        rows.forEach((r) => { byLink[r.idLink] = r; });
        this.results = byLink;
      }).catch(() => {
        if (current === this.loads) {
          this.resultsFailed = true;
        }
      });
    },
    /** reads the numbers of the page shown again */
    retryResults() {
      if (!this.page) {
        return;
      }
      this.resultsFailed = false;
      this.loadResults(this.loads, this.page);
    },
    resultOf(link: Link): LinkResult | null {
      return this.results ? this.results[link.idLink] || null : null;
    },
    basisText(link: Link): string {
      const result = this.resultOf(link);
      if (!result) {
        return '';
      }
      if (result.basis === 'link_id') {
        return this.tr(result.sharedWith > 1 ? 'ResultsBasis_link_id_shared' : 'ResultsBasis_link_id');
      }
      const text = this.tr(`ResultsBasis_${result.basis}`);
      return result.sharedWith > 1 ? `${text} ${this.tr('ResultsSharedHelp')}` : text;
    },
    /** visible under the visits unless the link is counted by a link ID it has alone */
    basisShort(link: Link): string {
      const result = this.resultOf(link);
      if (!result || (result.basis === 'link_id' && result.sharedWith <= 1)) {
        return '';
      }
      const short = this.tr(`ResultsBasisShort_${result.basis}`);
      return result.sharedWith > 1
        ? `${short}, ${this.tr('ResultsShared', this.number(result.sharedWith))}`
        : short;
    },
    number(n: number): string {
      return new Intl.NumberFormat(lang()).format(n);
    },
    /** visits or conversions of a link, formatted; empty while its results are not there */
    count(link: Link, metric: 'visits' | 'conversions'): string {
      const result = this.resultOf(link);
      return result ? this.number(result[metric]) : '';
    },
    /** search and status in the hash; empty or default values leave it */
    keepFilters() {
      MatomoUrl.updateHash({
        ...MatomoUrl.hashParsed.value,
        search: this.search.trim() === '' ? null : this.search,
        status: this.status === 'active' ? null : this.status,
      });
    },
    goTo(offset: number) {
      this.load(offset);
    },
    sourceMedium(link: Link): string {
      return [link.values.source, link.values.medium].filter((v) => v !== '').join(' / ');
    },
    shortTarget(url: string): string {
      return url.replace(/^https?:\/\//, '');
    },
    /** keyword and content: they tell links of the same campaign and channel apart */
    details(link: Link): string {
      const parts: string[] = [];
      if (link.values.keyword) {
        parts.push(this.tr('LabelValue', this.tr('FieldKeyword'), link.values.keyword));
      }
      if (link.values.content) {
        parts.push(this.tr('LabelValue', this.tr('FieldContent'), link.values.content));
      }
      return parts.join(', ');
    },
    date(iso: string): string {
      const parsed = new Date(iso);
      if (Number.isNaN(parsed.getTime())) {
        return iso;
      }
      // the page's language (Matomo sets it on <html>), so dates read as elsewhere in Matomo
      return parsed.toLocaleDateString(document.documentElement.lang || undefined, {
        year: 'numeric', month: 'short', day: 'numeric',
      });
    },
    dateTime(iso: string): string {
      const parsed = new Date(iso);
      return Number.isNaN(parsed.getTime())
        ? iso
        : parsed.toLocaleString(document.documentElement.lang || undefined);
    },
    archiveLabel(link: Link): string {
      return this.tr(link.archived ? 'RestoreLinkOf' : 'ArchiveLinkOf', link.values.campaign);
    },
    copyLabel(link: Link): string {
      if (this.copied === link.idLink) {
        return this.tr('Copied');
      }
      return this.copyFailed === link.idLink ? this.tr('CopyFailedShort') : this.tr('Copy');
    },
    /** a link made in Feinwerk Campaigns is shared by its short link */
    copyTarget(link: Link): string {
      return link.platform && link.platform.shortUrl ? link.platform.shortUrl : link.url;
    },
    copyTitle(link: Link): string {
      return link.platform && link.platform.shortUrl ? this.tr('PlatformLinkCopyShort') : this.tr('CopyLink');
    },
    copy(link: Link) {
      copyText(this.copyTarget(link)).then(() => {
        this.copied = link.idLink;
        this.copyFailed = 0;
        this.sent = this.canWrite && !link.archived && link.status === 'draft'
          ? { idLink: link.idLink, label: link.values.campaign, confirming: false }
          : null;
        window.setTimeout(() => {
          if (this.copied === link.idLink) {
            this.copied = 0;
          }
        }, 2000);
      }).catch(() => {
        // said at the row: the button reads "Not copied", its title the way out
        this.copyFailed = link.idLink;
      });
    },
    confirmSent() {
      if (!this.sent) {
        return;
      }
      this.sent.confirming = true;
      this.$nextTick(() => {
        // a ref inside v-for is a list
        const ref = this.$refs.sentCancel as HTMLElement | HTMLElement[] | undefined;
        const button = Array.isArray(ref) ? ref[0] : ref;
        if (button && typeof button.focus === 'function') {
          button.focus();
        }
      });
    },
    markLive(idLink: number) {
      this.busy = idLink;
      this.actionError = '';
      markLinkLive(this.idSite, idLink).then(() => {
        this.sent = null;
        this.load();
      }).catch((e: Error) => {
        this.actionError = e && e.message ? plainText(e.message) : this.tr('SaveFailed');
      }).finally(() => {
        this.busy = 0;
      });
    },
    /** draft, "live since 12.11." or ended */
    statusText(link: Link): string {
      if (link.status === 'live' && link.liveSince) {
        return this.tr('LiveSinceBadge', shortDay(link.liveSince));
      }
      return this.tr(`LinkStatus_${link.status}`);
    },
    toggleArchived(link: Link) {
      this.setArchived(link.idLink, link.values.campaign, !link.archived);
    },
    undoArchive() {
      if (this.notice) {
        const { idLink, archived } = this.notice;
        this.setArchived(idLink, '', !archived, true);
      }
    },
    /** archives or restores, then says so with an Undo that takes the focus (the row is gone) */
    setArchived(idLink: number, label: string, archived: boolean, isUndo = false) {
      this.busy = idLink;
      this.actionError = '';
      this.notice = null;
      archiveLink(this.idSite, idLink, archived).then(() => {
        if (!isUndo) {
          this.notice = {
            text: this.tr(archived ? 'LinkArchived' : 'LinkRestored', label),
            idLink,
            archived,
          };
        }
        this.load();
        this.$nextTick(() => {
          const undo = this.$refs.undo as HTMLElement | undefined;
          if (undo) {
            undo.focus();
          }
        });
      }).catch((e: Error) => {
        this.actionError = e && e.message ? plainText(e.message) : this.tr('SaveFailed');
      }).finally(() => {
        this.busy = 0;
      });
    },
    /** a reporting page of this website and period (the overview, Matomo's campaign report) */
    pageUrl(category: string, subcategory: string): string {
      const hash = {
        ...MatomoUrl.hashParsed.value,
        category,
        subcategory,
        idLink: null,
        campaign: null,
        // a campaign page left in the hash would open instead of the list
        campaignPage: null,
        campaignTab: null,
      };
      return `#?${MatomoUrl.stringify(hash)}`;
    },
    openBuilder(idLink: number) {
      MatomoUrl.updateHash({
        ...MatomoUrl.hashParsed.value,
        category: 'FeinwerkCampaignManager_Campaigns',
        subcategory: 'FeinwerkCampaignManager_LinkBuilder',
        idLink: idLink || null,
        // a campaign handed over earlier (overview "New link") must not fill an unrelated new link
        campaign: null,
      });
    },
  },
});
</script>
