<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Campaigns > Overview, the one Campaigns page: the setup checklist, the campaigns of the website
  with the numbers of the selected period (FeinwerkCampaignManager.getCampaigns), goal progress and
  warnings, as cards by phase or as one table (the switch, campaignsView in the hash); campaign
  details are created and changed in a side panel (addCampaign, updateCampaign). With campaignPage
  in the hash one campaign's page replaces the list (CampaignPage).
-->
<template>
  <div class="fwcmp-overview">
    <CampaignPage
      v-if="campaignPage"
      :id-site="idSite"
      :can-write="canWrite"
      :evolution-api-method="evolutionApiMethod"
      :segment-reports="segmentReports"
      :mcr-active="mcrActive"
      :marketplace-url="marketplaceUrl"
      :currency="currency"
      :site-name="siteName"
      :feedback="feedback"
      :promo="promo"
      :ad-promo="adPromo"
    />
    <template v-else>
      <div v-if="rows.length > 0 || showArchived" class="fwcmp-overview__bar">
        <div class="fwcmp-overview__actions">
          <button
            v-if="canWrite"
            type="button"
            class="btn fwci-primary"
            @click="openPanel(null)"
          >{{ tr('NewCampaign') }}</button>
          <!-- "New link" for everyone, as on every page: the builder also builds and copies links
            for users who cannot save them -->
          <button
            type="button"
            class="btn btn-outline"
            @click="openBuilder('')"
          >{{ tr('NewLink') }}</button>
        </div>
      </div>

      <section
        v-if="checklistItems.length > 0"
        class="fwcmp-checklist"
        :class="{ 'fwcmp-checklist--compact': checklist && checklist.complete }"
        :aria-label="tr('ChecklistTitle')"
      >
        <h3 v-if="checklist && !checklist.complete" class="fwcmp-step__title">
          {{ tr('ChecklistTitle') }}
        </h3>
        <ul class="fwcmp-checklist__items">
          <li
            v-for="item in checklistItems"
            :key="item.key"
            :class="{ 'is-done': item.done }"
          >
            <span
              class="fwcmp-checklist__mark"
              aria-hidden="true"
            >{{ item.done ? '✓' : '○' }}</span>
            <span class="fwcmp-sr-only">{{ item.done ? tr('Done') : tr('Open') }}</span>
            <span class="fwcmp-checklist__text">
              <!-- "recommended" has one look on every page -->
              <span
                v-if="!item.required && !item.done"
                class="fwcmp-badge fwcmp-badge--live"
              >{{ tr('Recommended') }}</span>
              {{ item.done ? tr(`Checklist_${item.key}`) : tr(`ChecklistTodo_${item.key}`) }}
              <a
                v-if="!item.done && item.key === 'goals'"
                :href="goalsUrl"
              >{{ tr('ChecklistGoalsAction') }}</a>
              <a
                v-if="!item.done && item.key === 'marketing_campaigns_reporting' && marketplaceUrl"
                :href="marketplaceUrl"
              >{{ tr('ChecklistMcrAction') }}</a>
              <template v-if="!item.done && item.key === 'marketing_campaigns_reporting'
                && !marketplaceUrl">{{ tr('ChecklistMcrAskSuperUser') }}</template>
            <button
              v-if="!item.done && item.key === 'saved_link'"
              type="button"
              class="fwcmp-linkbutton"
              @click="openBuilder('')"
            >{{ tr('OpenBuilder') }}</button>
            <button
              v-if="!item.done && item.key === 'campaign_details' && canWrite"
              type="button"
              class="fwcmp-linkbutton"
              @click="openPanel(null)"
            >{{ tr('NewCampaign') }}</button>
            </span>
          </li>
        </ul>
      </section>

      <!-- the scope of the numbers, and next to the list the switch that changes its view -->
      <div class="fwcmp-overview__scopeline">
        <div class="fwcmp-hint fwcmp-overview__scope">{{ scopeText }}</div>
        <SegmentedSwitch
          v-if="rows.length > 0"
          class="fwcmp-overview__view"
          :model-value="view"
          :options="viewOptions"
          :label="tr('ViewSwitch')"
          @update:model-value="setView($event)"
        />
      </div>
      <div v-if="segmentWaits" class="fwcmp-hint fwcmp-overview__segment">
        {{ tr('SegmentNotProcessed') }}
      </div>
      <!-- campaigns split over several spellings: their rows below show only a part each -->
      <div v-if="openFindings.length > 0" class="fwcmp-hint fwcmp-overview__spellings">
        {{ openFindings.length === 1
          ? tr('SpellingsOpenOne') : tr('SpellingsOpenMany', number(openFindings.length)) }}
        <a :href="qualityUrl()">{{ tr('SpellingsOpenLink') }}</a>
      </div>

      <!-- a change of spellings is shown on its card while it is saved: the cards stay in place -->
      <ActivityIndicator :loading="loading && joining === ''" />
      <Alert v-if="error" severity="danger">
        {{ error }}
        <button
          type="button"
          class="btn btn-outline fwcmp-retry"
          @click="load()"
        >{{ tr('Retry') }}</button>
      </Alert>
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

      <div v-if="!loading && !error && rows.length === 0" class="fwcmp-empty">
        <p>{{ emptyText }}</p>
        <div v-if="!showArchived" class="fwcmp-empty__actions">
          <button
            type="button"
            class="btn fwci-primary"
            @click="openBuilder('')"
          >{{ tr('OpenBuilder') }}</button>
          <button
            v-if="canWrite"
            type="button"
            class="btn btn-outline"
            @click="openPanel(null)"
          >{{ tr('NewCampaign') }}</button>
        </div>
      </div>

      <CampaignTable
        v-if="view === 'table' && rows.length > 0"
        :rows="rows"
        :currency="currency"
        :can-write="canWrite"
        :busy="busy"
        :report-open="reportOnlyOpen"
        :analyse-url="analyseUrl"
        @new-link="openBuilder($event.campaign)"
        @details="openPanel($event)"
        @archive="toggleArchived($event)"
        @toggle-report="reportOnlyToggled = !reportOnlyOpen"
      />
      <section
        v-for="group in (view === 'table' ? [] : groups)"
        :key="group.phase"
        class="fwcmp-phase"
        :class="{ 'fwcmp-phase--reportonly': group.phase === 'report' }"
      >
        <h3 v-if="group.phase !== 'report'" class="fwcmp-step__title">
          {{ tr(`Phase_${group.phase}`) }} ({{ group.rows.length }})
        </h3>
        <template v-else>
          <h3 class="fwcmp-step__title">
            <button
              type="button"
              class="fwcmp-disclosure"
              :aria-expanded="reportOnlyOpen ? 'true' : 'false'"
              aria-controls="fwcmp-reportonly-cards"
              @click="reportOnlyToggled = !reportOnlyOpen"
            >
              <span
                class="fwcmp-disclosure__mark"
                aria-hidden="true"
              >{{ reportOnlyOpen ? '▾' : '▸' }}</span>
              {{ tr('OnlyCountedGroup') }} ({{ group.rows.length }})
            </button>
          </h3>
          <div class="fwcmp-hint">{{ tr('OnlyCountedHelp') }}</div>
        </template>
        <ul
          v-show="group.phase !== 'report' || reportOnlyOpen"
          :id="group.phase === 'report' ? 'fwcmp-reportonly-cards' : undefined"
          :data-phase="group.phase"
          class="fwcmp-cards"
        >
          <li
            v-for="row in shownRows(group)"
            :key="row.campaign"
            class="fwcmp-card"
          >
            <div class="fwcmp-card__head">
              <h4 class="fwcmp-card__name">
                <a :href="campaignPageUrl(row.campaign)">{{ row.name || row.campaign }}</a>
              </h4>
              <code v-if="row.name" class="fwcmp-card__value">{{ row.campaign }}</code>
              <!-- a campaign of the connected workspace: open it there -->
              <a
                v-if="row.platform && row.platform.appUrl"
                class="fwcmp-applink"
                :href="row.platform.appUrl"
                target="_blank"
                rel="noopener noreferrer"
                :title="tr('PlatformOpenCampaignTooltip')"
                :aria-label="tr('PlatformOpenCampaignOf', label(row))"
              >Feinwerk Campaigns<span class="icon-outlink" aria-hidden="true" /></a>
              <!-- its real status in the workspace -->
              <span
                v-if="row.platform"
                class="fwcmp-badge"
                :title="tr('PlatformStatusInWorkspace')"
              >{{ tr(statusKey(row)) }}</span>
            </div>
            <div v-if="row.spellings.length" class="fwcmp-card__meta fwcmp-spellings">
              {{ countsAlso(row.spellings, tr) }}
              <!-- right after the change "Undo" on the card does the same -->
              <a
                v-if="canWrite && !isJoined(row)"
                :href="qualityUrl(row.spellings[0])"
                :aria-label="tr('LabelValue', tr('SpellingsChange'), label(row))"
              >{{ tr('SpellingsChange') }}</a>
            </div>
            <div class="fwcmp-card__meta">
              {{ cardMeta(row) }}<template
                v-if="row.activeLinks > 0"
              >,
                {{ linksText(row) }}
              </template>
            </div>
            <dl class="fwcmp-card__numbers">
              <div>
                <dt>{{ tr('Visits') }}</dt>
                <dd>{{ number(row.period.visits) }}</dd>
              </div>
              <div>
                <dt>{{ tr('Conversions') }}</dt>
                <dd>{{ number(row.period.conversions) }}</dd>
              </div>
              <div>
                <dt>{{ tr('Revenue') }}</dt>
                <dd>{{ money(row.period.revenue) }}</dd>
              </div>
            </dl>
            <!-- what Matomo counts under other spellings of this campaign: one click adds it -->
            <SpellingOffer
              v-if="offers[row.campaign] || isJoined(row) || isSaving(row) || failedOn(row)"
              :data-offer="row.campaign"
              :campaign="row.campaign"
              :spellings="offers[row.campaign] ? offers[row.campaign].spellings : []"
              :visits="offers[row.campaign] ? offers[row.campaign].visits : 0"
              :joined="isJoined(row)"
              :busy="joining !== ''"
              :saving="isSaving(row)"
              :failed="failedOn(row)"
              @join="countTogether(row)"
              @undo="undoTogether"
            />
            <div v-if="row.goal" class="fwcmp-goal">
              <div class="fwcmp-goal__label">
                {{ goalText(row) }}
              </div>
              <div
                class="fwcmp-goal__bar"
                role="progressbar"
                :aria-valuenow="Math.min(100, percent(row))"
                aria-valuemin="0"
                aria-valuemax="100"
                :aria-label="goalText(row)"
              >
                <span
                  class="fwcmp-goal__fill"
                  :style="{ width: `${Math.min(100, percent(row))}%` }"
                />
              </div>
              <div v-if="!row.goal.complete" class="fwcmp-hint">
                {{ tr('GoalPartial', day(row.goal.from)) }}
              </div>
            </div>
            <div v-else-if="goalSet(row)" class="fwcmp-goal__label">
              {{ goalLine(row) }}
            </div>
            <div
              v-for="w in warningsOf(row)"
              :key="w"
              class="fwcmp-msg fwcmp-msg--warning"
            >{{ tr(`Warning_${w}`) }}</div>
            <div v-if="row.notes" class="fwcmp-card__notes" :title="row.notes">{{ row.notes }}</div>
            <div class="fwcmp-card__actions">
              <button
                v-if="canWrite"
                type="button"
                class="fwcmp-action"
                :aria-label="tr(row.hasDetails ? 'EditDetailsOf' : 'AddDetailsOf', label(row))"
                @click="openPanel(row)"
              >{{ row.hasDetails ? tr('EditDetails') : tr('AddDetails') }}</button>
              <button
                type="button"
                class="fwcmp-action"
                :aria-label="tr('NewLinkFor', label(row))"
                @click="openBuilder(row.campaign)"
              >{{ tr('NewLink') }}</button>
              <a
                class="fwcmp-action"
                :href="analyseUrl(row)"
                :aria-label="tr('AnalyseInMatomoOf', label(row))"
              >{{ tr('AnalyseInMatomo') }}</a>
              <a
                v-if="startUrl(row)"
                class="fwcmp-action"
                :href="startUrl(row)"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="tr('PlatformStartCampaignOf', label(row))"
              >{{ tr('PlatformStartCampaign') }}<span class="icon-outlink" aria-hidden="true" /></a>
              <button
                v-if="canWrite && row.hasDetails"
                type="button"
                class="fwcmp-action"
                :disabled="busy === row.campaign"
                :aria-label="archiveLabel(row)"
                @click="toggleArchived(row)"
              >{{ row.phase === 'archived' ? tr('Restore') : tr('Archive') }}</button>
            </div>
          </li>
        </ul>
        <button
          v-if="shownRows(group).length < group.rows.length
            && (group.phase !== 'report' || reportOnlyOpen)"
          type="button"
          class="btn btn-outline fwcmp-phase__more"
          :aria-label="showAllLabel(group)"
          @click="showAll(group.phase)"
        >{{ tr('ShowAllCount', `${group.rows.length}`) }}</button>
      </section>

      <div class="fwcmp-overview__archived">
        <button type="button" class="fwcmp-linkbutton" @click="toggleShowArchived">
          {{ showArchived ? tr('ShowActiveCampaigns') : tr('ShowArchivedCampaigns') }}
        </button>
      </div>

      <CampaignDetailsPanel
        :open="panelOpen"
        :id-site="idSite"
        :row="panelRow"
        :rows="rows"
        :currency="currency"
        scope-class="fwcmp-overview"
        @update:open="panelOpen = $event"
        @changed="load()"
      />

      <FeedbackBar
        v-if="feedback"
        class="fwcmp-page-feedback"
        :id-site="idSite"
        topic="overview"
        :question="tr('FeedbackQuestion_overview')"
        :feedback="feedback"
      />
      <PromoLine
        :promo="promo"
        :dismiss-label="tr('PromoDismiss')"
      />
    </template>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import {
  ActivityIndicator,
  Alert,
  MatomoUrl,
  translate,
} from 'CoreHome';
import {
  archiveCampaign,
  CampaignRow,
  ChecklistItem,
  fetchCampaigns,
  fetchChecklist,
  fetchQualityIssues,
  Phase,
  QualityIssues,
} from './api';
import CampaignDetailsPanel from './CampaignDetailsPanel.vue';
import CampaignPage from './CampaignPage.vue';
import CampaignTable from './CampaignTable.vue';
import SegmentedSwitch, { SegmentedOption } from './SegmentedSwitch.vue';
import FeedbackBar, { FeedbackSettings } from './FeedbackBar.vue';
import PromoLine, { PromoVariables } from './PromoLine.vue';
import { goalPercent, goalSetLine, goalSetText } from './goal';
import plainText from './plainText';
import { startUrl, statusKey } from './workspaceStatus';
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
import SpellingOffer from './SpellingOffer.vue';
import {
  campaignSegment,
  countsAlso,
  qualityUrl,
  reportRow,
} from './spellings';
import {
  CATEGORY,
  campaignPageUrl,
  CampaignsView,
  chooseView,
  currentView,
} from './campaignPage';

const PREFIX = 'FeinwerkCampaignManager_';
const PHASES: Phase[] = ['running', 'preparing', 'ended', 'archived'];
/** cards per phase before "Show all (n)": hundreds of campaigns stay quick to read */
const CARDS_PER_PHASE = 24;

/** the call, given up after limit milliseconds (0: never) */
function inTime<T>(limit: number, call: Promise<T>): Promise<T> {
  return limit > 0 ? within(call, limit) : call;
}

function lang(): string | undefined {
  return document.documentElement.lang || undefined;
}

interface State {
  /** a newer load of this page wins over a slower older one */
  loads: number;
  rows: CampaignRow[];
  checklist: { complete: boolean, items: ChecklistItem[] } | null;
  loading: boolean;
  error: string;
  actionError: string;
  busy: string;
  showArchived: boolean;
  panelOpen: boolean;
  /** the campaign the details panel edits or starts from; null for a new one */
  panelRow: CampaignRow | null;
  notice: { text: string, campaign: string, label: string, archived: boolean } | null;
  /** the user's choice for the report-only group; null: collapsed while planned campaigns exist */
  reportOnlyToggled: boolean | null;
  /** phases whose cards are all shown (each shows CARDS_PER_PHASE at first) */
  expanded: Record<string, boolean>;
  /** the data quality findings of the period; null until they are read, and for viewers */
  findings: QualityIssues | null;
  /** they were read after the last change of spellings */
  findingsFresh: boolean;
  /** the campaign whose spellings are being counted together or separately */
  joining: string;
  /** the card whose spellings count together since the last click, with the way back */
  joined: { card: string, undo: SpellingChange } | null;
  joinFailed: { card: string, text: string } | null;
  /** the active list is empty while archived campaigns exist (asked only then) */
  allArchived: boolean;
}

export default defineComponent({
  props: {
    idSite: { type: Number, required: true },
    canWrite: { type: Boolean, default: false },
    /** the website's currency code (ISO 4217), for revenue */
    currency: { type: String, default: '' },
    /** Matomo's Marketplace for super users ('' for everyone else or when it is off) */
    marketplaceUrl: { type: String, default: '' },
    /** Marketing Campaigns Reporting is active: a campaign page can count links with a link ID */
    mcrActive: { type: Boolean, default: false },
    /** the campaign page's evolution graph (MarketingCampaignsReporting.getName while active) */
    evolutionApiMethod: { type: String, default: 'Referrers.getCampaigns' },
    /** Matomo archives a segment on request: a campaign page then links segmented reports */
    segmentReports: { type: Boolean, default: false },
    siteName: { type: String, default: '' },
    /** the feedback row at the end of the page (Feinwerk kit); null in Widgetize embeds */
    feedback: { type: Object as PropType<FeedbackSettings | null>, default: null },
    /** the kit's tip line after the feedback row (Promo\PromoLine); null: none */
    promo: { type: Object as PropType<PromoVariables | null>, default: null },
    /** the line in its place on the result of an ad campaign; null: none */
    adPromo: { type: Object as PropType<PromoVariables | null>, default: null },
  },
  components: {
    ActivityIndicator,
    Alert,
    FeedbackBar,
    PromoLine,
    SpellingOffer,
    CampaignDetailsPanel,
    CampaignPage,
    CampaignTable,
    SegmentedSwitch,
  },
  data(): State {
    return {
      loads: 0,
      rows: [],
      checklist: null,
      loading: false,
      error: '',
      actionError: '',
      busy: '',
      showArchived: false,
      panelOpen: false,
      panelRow: null,
      notice: null,
      reportOnlyToggled: null,
      expanded: {},
      findings: null,
      findingsFresh: false,
      joining: '',
      joined: null,
      joinFailed: null,
      allArchived: false,
    };
  },
  created() {
    if (!this.campaignPage) {
      this.load();
    }
  },
  watch: {
    campaignPage(campaign: string) {
      if (campaign) {
        // the list's notices and its panel belong to the list, not to the way back
        this.notice = null;
        this.actionError = '';
        this.panelOpen = false;
        this.joined = null;
        this.joinFailed = null;
        return;
      }
      // back from a campaign's page: its details may have changed there
      this.load();
    },
  },
  computed: {
    /** the campaign whose page is open ('' for the list) */
    campaignPage(): string {
      const value = MatomoUrl.hashParsed.value.campaignPage;
      return typeof value === 'string' ? value : '';
    },
    view(): CampaignsView {
      return currentView();
    },
    viewOptions(): SegmentedOption[] {
      return [
        { value: 'cards', label: this.tr('ViewCards') },
        { value: 'table', label: this.tr('ViewTable') },
      ];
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
    /** a segment is chosen that Matomo only processes in its archiving run */
    segmentWaits(): boolean {
      return !this.segmentReports && this.segment !== '';
    },
    /** planned campaigns by phase, then the values only Matomo counted (no details, no link) */
    groups(): { phase: Phase | 'report', rows: CampaignRow[] }[] {
      const planned = this.rows.filter((r) => r.source !== 'report');
      const groups: { phase: Phase | 'report', rows: CampaignRow[] }[] = PHASES.map((phase) => ({
        phase,
        rows: planned.filter((r) => r.phase === phase),
      }));
      groups.push({ phase: 'report', rows: this.rows.filter((r) => r.source === 'report') });
      return groups.filter((g) => g.rows.length > 0);
    },
    /**
     * campaigns Matomo counts under other spellings too, as the offers on the cards: open to be
     * counted together (values with links of their own each may be different campaigns, an
     * archived one stays apart)
     */
    openFindings(): QualityIssues['variants'] {
      return (this.findings ? this.findings.variants : []).filter((g) => !g.maybeDistinct
        && furtherOf(g).some((v) => v.visits > 0));
    },
    /**
     * The card a campaign value stands on, '' without one: the value as it is, else as Matomo's
     * reports show it. A campaign without details takes the reports' name ("summer sale" for
     * "summer+sale") as soon as something counts with it.
     */
    cardOf(): (campaign: string) => string {
      const own = new Set(this.rows.map((r) => r.campaign));
      const shown = new Map<string, string>();
      this.rows.forEach((r) => {
        const row = reportRow(r.campaign);
        if (!shown.has(row)) {
          shown.set(row, r.campaign);
        }
      });
      return (campaign) => (own.has(campaign) ? campaign : shown.get(reportRow(campaign)) || '');
    },
    /**
     * What counts under other spellings, on the card of the campaign they would count under; also
     * where Matomo has not counted the campaign's own spelling yet.
     */
    offers(): Record<string, {
      finding: QualityIssues['variants'][number], spellings: string[], visits: number,
    }> {
      // no prototype: a visitor's campaign value can be "constructor"
      const out: Record<string, {
        finding: QualityIssues['variants'][number], spellings: string[], visits: number,
      }> = Object.create(null);
      (this.findings ? this.findings.variants : []).forEach((finding) => {
        const card = finding.maybeDistinct ? '' : this.cardOf(finding.suggested);
        const further = furtherOf(finding);
        const visits = further.reduce((sum, v) => sum + v.visits, 0);
        if (card && visits > 0) {
          out[card] = { finding, spellings: further.map((v) => v.value), visits };
        }
      });
      return out;
    },
    /** the report-only group is collapsed while planned campaigns exist, until the user opens it */
    reportOnlyOpen(): boolean {
      if (this.reportOnlyToggled !== null) {
        return this.reportOnlyToggled;
      }
      return !this.rows.some((r) => r.source !== 'report');
    },
    /** every step while a required one is open; then only the open recommended ones, one line */
    checklistItems(): ChecklistItem[] {
      if (!this.checklist) {
        return [];
      }
      return this.checklist.complete
        ? this.checklist.items.filter((i) => !i.done)
        : this.checklist.items;
    },
    emptyText(): string {
      if (this.showArchived) {
        return this.tr('NoArchivedCampaigns');
      }
      if (this.allArchived) {
        return this.tr('AllCampaignsArchived');
      }
      // links or details exist, only not in this period
      const used = this.checklist
        && this.checklist.items.some((i) => (i.key === 'saved_link' || i.key === 'campaign_details') && i.done);
      return used ? this.tr('NoCampaignsInPeriod') : this.tr('NoCampaignsYet');
    },
    goalsUrl(): string {
      return `?module=Goals&action=manage&idSite=${this.idSite}&period=${encodeURIComponent(this.period)}`
        + `&date=${encodeURIComponent(this.date)}`;
    },
  },
  methods: {
    /**
     * the cards a phase shows: the ones with a warning first (they need attention, and with no
     * visits they would sort last), then the rest; the first CARDS_PER_PHASE until "Show all"
     */
    shownRows(group: { phase: string, rows: CampaignRow[] }): CampaignRow[] {
      const ordered = [
        ...group.rows.filter((r) => r.warnings.length > 0),
        ...group.rows.filter((r) => r.warnings.length === 0),
      ];
      return this.expanded[group.phase] ? ordered : ordered.slice(0, CARDS_PER_PHASE);
    },
    /** no visit since the start: not where the card names the visits under other spellings */
    warningsOf(row: CampaignRow): string[] {
      return row.warnings.filter((w) => w !== 'no_visits_since_start' || !this.offers[row.campaign]);
    },
    /** "Running: Show all (30)": one name per phase for screen readers */
    showAllLabel(group: { phase: string, rows: CampaignRow[] }): string | undefined {
      if (group.phase === 'report') {
        return undefined;
      }
      const phase = this.tr(`Phase_${group.phase}`);
      return this.tr('LabelValue', phase, this.tr('ShowAllCount', `${group.rows.length}`));
    },
    /** shows every card of a phase; the focus goes to the first card that was hidden */
    showAll(phase: string) {
      this.expanded = { ...this.expanded, [phase]: true };
      this.$nextTick(() => {
        const list = this.$el.querySelector(`ul[data-phase="${phase}"]`) as HTMLElement | null;
        const first = `li:nth-child(${CARDS_PER_PHASE + 1}) a`;
        // card CARDS_PER_PHASE + 1: the first one beyond the cards shown at first
        const link = list ? list.querySelector(first) as HTMLElement | null : null;
        if (link) {
          link.focus();
        }
      });
    },
    statusKey,
    startUrl,
    countsAlso,
    qualityUrl,
    tr(key: string, ...args: string[]): string {
      return translate(PREFIX + key, ...args);
    },
    label(row: CampaignRow): string {
      return row.name || row.campaign;
    },
    /** "2 saved links: 1 live, 1 draft": the card counts the link states */
    linksText(row: CampaignRow): string {
      const count = row.activeLinks === 1
        ? this.tr('OneSavedLink')
        : this.tr('SavedLinksCount', `${row.activeLinks}`);
      const states = row.linkStates || { draft: 0, live: 0, ended: 0 };
      const parts: string[] = [];
      ([['live', 'Live'], ['draft', 'Draft'], ['ended', 'Ended']] as const).forEach(([key, name]) => {
        const n = states[key];
        if (n > 0) {
          const part = n === 1 ? this.tr(`LinkState${name}One`) : this.tr(`LinkState${name}Many`, `${n}`);
          // the number stays with its word at the end of a line
          parts.push(part.replace(/ /g, '\u00a0'));
        }
      });
      return parts.length ? this.tr('LinkStatesSummary', count, parts.join(', ')) : count;
    },
    archiveLabel(row: CampaignRow): string {
      return this.tr(row.phase === 'archived' ? 'RestoreCampaignOf' : 'ArchiveCampaignOf', this.label(row));
    },
    /** @param limit give up after this many milliseconds (0: never) */
    load(limit = 0): Promise<void> {
      this.loads += 1;
      const current = this.loads;
      this.loading = true;
      this.error = '';
      // after a change of spellings the cards and what is still open change at once; otherwise the
      // findings are asked for once the campaigns are there
      const changed = this.joining !== '';
      return Promise.all([
        inTime(limit, fetchCampaigns(
          this.idSite,
          this.period,
          this.date,
          this.segment,
          this.showArchived ? 'archived' : 'active',
        )),
        inTime(limit, fetchChecklist(this.idSite)),
        changed && !this.showArchived
          ? inTime(limit, this.readFindings()).catch(() => null) : null,
      ]).then(([rows, checklist, findings]) => {
        if (current !== this.loads) {
          return;
        }
        this.rows = rows;
        this.checklist = checklist;
        // the active list holds every campaign with details that is not archived: empty while
        // details exist means they are all archived (the checklist counts archived ones too)
        const details = checklist.items.find((i) => i.key === 'campaign_details');
        this.allArchived = !this.showArchived && rows.length === 0
          && !!details && details.count > 0;
        if (changed) {
          this.setFindings(findings);
        } else if (this.canWrite && !this.showArchived && rows.length > 1) {
          this.readFindings().catch(() => null).then((found) => {
            // a change begun meanwhile reads them again itself
            if (current === this.loads && !this.joining) {
              this.setFindings(found);
            }
          });
        } else {
          this.setFindings(null);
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
    /** for users who can put spellings together */
    readFindings(): Promise<QualityIssues> {
      return fetchQualityIssues(this.idSite, this.period, this.date, this.segment);
    },
    setFindings(findings: QualityIssues | null) {
      this.findings = findings;
      this.findingsFresh = findings !== null;
    },
    isJoined(row: CampaignRow): boolean {
      return !!this.joined && this.cardOf(this.joined.card) === row.campaign;
    },
    isSaving(row: CampaignRow): boolean {
      return this.joining !== '' && this.cardOf(this.joining) === row.campaign;
    },
    failedOn(row: CampaignRow): string {
      const failed = this.joinFailed;
      return failed && this.cardOf(failed.card) === row.campaign ? failed.text : '';
    },
    countTogether(row: CampaignRow) {
      const offer = this.offers[row.campaign];
      if (offer) {
        this.changeSpellings(countingTogether(offer.finding), row.campaign);
      }
    },
    undoTogether() {
      if (this.joined) {
        this.changeSpellings(this.joined.undo, this.joined.card);
      }
    },
    /** makes the change, then reads the campaigns again; the card says what has changed */
    changeSpellings(change: SpellingChange, card: string) {
      if (this.joining) {
        return;
      }
      this.joining = card;
      this.joinFailed = null;
      this.actionError = '';
      this.notice = null;
      const now = this.findings ? this.findings.together : [];
      const undo = wayBack(change, now);
      // only findings read after the last change can tell what still counts together
      const known = this.findings && this.findingsFresh ? now : null;
      this.findingsFresh = false;
      let failure = '';
      writeChange(this.idSite, change, known).catch((e: Error) => {
        failure = saidBy(e) || this.tr('SpellingsFailed');
      }).then(() => {
        // findings another load read during the change may be older than it
        this.findingsFresh = false;
        return this.load(PATIENCE_WRITING);
      }).then(() => {
        this.joining = '';
        // an answer can get lost: what counts together now decides
        const done = this.findingsFresh && !!this.findings
          && isDone(change, this.findings.together);
        if (!failure || done) {
          this.joined = change.together ? { card, undo } : null;
        } else if (this.cardOf(card)) {
          this.joinFailed = { card, text: failure };
        } else {
          this.actionError = failure;
        }
        this.showCard(card);
        this.keepFocus(card);
      });
    },
    /** with fewer visits a card can fall behind the first ones of its phase: then all are shown */
    showCard(card: string) {
      const at = this.cardOf(card);
      const group = this.groups.find((g) => g.rows.some((r) => r.campaign === at));
      if (group && !this.shownRows(group).some((r) => r.campaign === at)) {
        this.expanded = { ...this.expanded, [group.phase]: true };
      }
    },
    /**
     * The button clicked is gone, and the card may have moved: the focus goes to the one in its
     * place, unless the user is somewhere else by now.
     */
    keepFocus(card: string) {
      this.$nextTick(() => {
        const all = (this.$el as HTMLElement).querySelectorAll<HTMLElement>('[data-offer]');
        const offer = Array.from(all).find((e) => e.dataset.offer === this.cardOf(card));
        const button = offer ? offer.querySelector('button') : null;
        const at = document.activeElement;
        if (button && (!at || at === document.body || (offer && offer.contains(at)))) {
          button.focus();
        }
      });
    },
    toggleShowArchived() {
      this.showArchived = !this.showArchived;
      this.notice = null;
      this.joined = null;
      this.joinFailed = null;
      this.load();
    },
    number(value: number): string {
      return new Intl.NumberFormat(lang()).format(value);
    },
    /** as Matomo shows money: no decimals for whole amounts, exactly two otherwise ("206,10 €") */
    money(value: number): string {
      const digits = Number.isInteger(Math.round(value * 100) / 100) ? 0 : 2;
      if (this.currency) {
        try {
          return new Intl.NumberFormat(lang(), {
            style: 'currency',
            currency: this.currency,
            minimumFractionDigits: digits,
            maximumFractionDigits: digits,
          }).format(value);
        } catch (e) {
          // an unknown currency code: the number alone
        }
      }
      return new Intl.NumberFormat(lang(), {
        minimumFractionDigits: digits, maximumFractionDigits: digits,
      }).format(value);
    },
    day(iso: string): string {
      const parsed = new Date(`${iso}T00:00:00Z`);
      return Number.isNaN(parsed.getTime()) ? iso : parsed.toLocaleDateString(lang(), {
        year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
      });
    },
    /** a campaign value only Matomo counted has no dates: its phase instead */
    cardMeta(row: CampaignRow): string {
      return row.source === 'report' ? this.tr(`CampaignPhase_${row.phase}`) : this.periodText(row);
    },
    periodText(row: CampaignRow): string {
      if (row.startDate && row.endDate) {
        return this.tr('FromTo', this.day(row.startDate), this.day(row.endDate));
      }
      if (row.startDate) {
        // a start still to come reads "from", not "since"
        return this.tr(row.phase === 'preparing' ? 'StartsOn' : 'Since', this.day(row.startDate));
      }
      if (row.endDate) {
        return this.tr('Until', this.day(row.endDate));
      }
      return this.tr('NoDates');
    },
    percent(row: CampaignRow): number {
      return goalPercent(row.goal);
    },
    /** the saved goal while it has no progress yet, and why */
    goalSet(row: CampaignRow): string {
      return goalSetText(row, this);
    },
    goalLine(row: CampaignRow): string {
      return goalSetLine(row, this, 'GoalResultOnPage');
    },
    goalText(row: CampaignRow): string {
      if (!row.goal) {
        return '';
      }
      const value = row.goal.metric === 'revenue' ? this.money(row.goal.value) : this.number(row.goal.value);
      const target = row.goal.metric === 'revenue'
        ? this.money(row.goal.target)
        : this.number(row.goal.target);
      return this.tr(
        `GoalProgress_${row.goal.metric}`,
        value,
        target,
        `${this.percent(row)}`,
        this.day(row.goal.from),
      );
    },
    /**
     * Matomo's visitor log with the campaign as segment: it reads the visits themselves, so it
     * works where Matomo does not archive segments on request (most instances; a segmented
     * report would stay empty there)
     */
    analyseUrl(row: CampaignRow): string {
      const segment = campaignSegment(row.campaign, row.spellings);
      const base = `idSite=${this.idSite}&period=${encodeURIComponent(this.period)}`
        + `&date=${encodeURIComponent(this.date)}`;
      return `?module=CoreHome&action=index&${base}#?${base}`
        + `&category=General_Visitors&subcategory=Live_VisitorLog&segment=${encodeURIComponent(segment)}`;
    },
    /** the campaign's page on this page */
    campaignPageUrl(campaign: string): string {
      return campaignPageUrl(campaign);
    },
    setView(view: string) {
      chooseView(view === 'table' ? 'table' : 'cards');
    },
    openBuilder(campaign: string) {
      MatomoUrl.updateHash({
        ...MatomoUrl.hashParsed.value,
        category: CATEGORY,
        subcategory: 'FeinwerkCampaignManager_LinkBuilder',
        idLink: null,
        campaign: campaign || null,
      });
    },
    openPanel(row: CampaignRow | null) {
      this.panelRow = row;
      this.panelOpen = true;
    },
    toggleArchived(row: CampaignRow) {
      this.setArchived(row.campaign, this.label(row), row.phase !== 'archived');
    },
    undoArchive() {
      if (this.notice) {
        const { campaign, archived, label } = this.notice;
        this.setArchived(campaign, label, !archived);
      }
    },
    /** archives or restores, then says so with an Undo that takes the focus (the card is gone) */
    setArchived(campaign: string, label: string, archived: boolean) {
      this.busy = campaign;
      this.actionError = '';
      this.notice = null;
      this.joined = null;
      this.joinFailed = null;
      archiveCampaign(this.idSite, campaign, archived).then(() => {
        this.notice = {
          text: this.tr(archived ? 'CampaignArchived' : 'CampaignRestored', label),
          campaign,
          label,
          archived,
        };
        this.load();
        this.$nextTick(() => {
          const undo = this.$refs.undo as HTMLElement | undefined;
          if (undo) {
            undo.focus();
          }
        });
      }).catch((e: Error) => {
        this.actionError = e && e.message
          ? plainText(e.message)
          : this.tr(archived ? 'CampaignArchiveFailed' : 'CampaignRestoreFailed');
      }).finally(() => {
        this.busy = '';
      });
    },
  },
});
</script>
