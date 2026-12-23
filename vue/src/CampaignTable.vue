<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Campaigns > Overview, table view: the campaigns of the overview as one sortable table, planned
  campaigns first (those with a warning on top, as in the cards) and the values only Matomo counted
  folded at the end. A column every row leaves empty is not shown. Each name opens the campaign's
  page; each row has the cards' actions (a new link, and in its menu details, the visitor log,
  archive or restore).
-->
<template>
  <div class="fwcmp-pages">
    <template v-for="group in tableGroups" :key="group.key">
      <template v-if="group.key === 'report'">
        <h3 class="fwcmp-step__title fwcmp-pages__group">
          <button
            type="button"
            class="fwcmp-disclosure"
            :aria-expanded="reportOpen ? 'true' : 'false'"
            aria-controls="fwcmp-pages-reportonly"
            @click="$emit('toggle-report')"
          >
            <span
              class="fwcmp-disclosure__mark"
              aria-hidden="true"
            >{{ reportOpen ? '▾' : '▸' }}</span>
            {{ tr('OnlyCountedGroup') }} ({{ group.rows.length }})
          </button>
        </h3>
        <div class="fwcmp-hint">{{ tr('OnlyCountedHelp') }}</div>
      </template>
      <div
        v-show="group.key !== 'report' || reportOpen"
        :id="group.key === 'report' ? 'fwcmp-pages-reportonly' : undefined"
        class="fwcmp-tablewrap"
      >
        <table v-content-table class="entityTable dataTable fwcmp-table fwcmp-pages__table">
          <thead>
            <tr>
              <th
                v-for="col in columns"
                :key="col.key"
                :class="col.num ? 'fwcmp-table__num' : ''"
                :aria-sort="ariaSort(col.key)"
              >
                <button
                  type="button"
                  class="fwcmp-sort"
                  @click="sortBy(col.key)"
                >{{ col.label }}<span
                  class="fwcmp-sort__mark"
                  aria-hidden="true"
                >{{ sortKey === col.key ? (sortDesc ? ' ▾' : ' ▴') : '' }}</span></button>
              </th>
              <th class="fwcmp-table__rowactions">
                <span class="fwcmp-sr-only">{{ tr('Actions') }}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in group.rows" :key="row.campaign">
              <td class="fwcmp-table__main" :data-label="tr('FieldCampaign')">
                <!-- one block, so the stacked rows at phone width keep it together -->
                <span class="fwcmp-table__mainvalue">
                  <a
                    :href="pageUrl(row.campaign)"
                    class="fwcmp-table__campaign"
                    :aria-label="tr('OpenCampaign', label(row))"
                  >{{ label(row) }}</a>
                  <code v-if="row.name" class="fwcmp-card__value">{{ row.campaign }}</code>
                  <a
                    v-if="row.platform && row.platform.appUrl"
                    class="fwcmp-applink"
                    :href="row.platform.appUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    :title="tr('PlatformOpenCampaignTooltip')"
                    :aria-label="tr('PlatformOpenCampaignOf', label(row))"
                  >Feinwerk Campaigns<span class="icon-outlink" aria-hidden="true" /></a>
                  <span v-if="row.spellings.length" class="fwcmp-table__note fwcmp-spellings">
                    {{ countsAlso(row.spellings, tr) }}
                    <a
                      v-if="canWrite"
                      :href="qualityUrl(row.spellings[0])"
                      :aria-label="tr('LabelValue', tr('SpellingsChange'), label(row))"
                    >{{ tr('SpellingsChange') }}</a>
                  </span>
                </span>
              </td>
              <td :data-label="tr('LinkStatusHead')">
                <!-- one block: stacked rows keep the status and its warning together -->
                <div class="fwcmp-table__mainvalue">
                  {{ tr(statusKey(row)) }}
                  <!-- the warnings: short here, the whole sentence for screen readers -->
                  <div
                    v-for="w in row.warnings"
                    :key="w"
                    class="fwcmp-msg fwcmp-msg--warning fwcmp-table__warning"
                  ><span aria-hidden="true">{{ tr(`ShortWarning_${w}`) }}</span><span
                    class="fwcmp-sr-only"
                  >{{ tr(`Warning_${w}`) }}</span></div>
                </div>
              </td>
              <td v-if="show.period" :data-label="tr('CampaignPeriod')">
                {{ tablePeriodText(row) }}
              </td>
              <td class="fwcmp-table__num" :data-label="tr('Visits')">
                {{ number(row.period.visits) }}
              </td>
              <td class="fwcmp-table__num" :data-label="tr('Conversions')">
                {{ number(row.period.conversions) }}
              </td>
              <td class="fwcmp-table__num fwcmp-nowrap" :data-label="tr('Revenue')">
                {{ money(row.period.revenue) }}
              </td>
              <td
                v-if="show.goal"
                :class="row.goal ? 'fwcmp-nowrap' : ''"
                :data-label="tr('GoalProgressHead')"
              >
                <template v-if="row.goal">{{ percent(row) }} %</template>
                <span v-else class="fwcmp-table__note">{{ goalSet(row) }}</span>
              </td>
              <td v-if="show.links" :data-label="tr('Links')">{{ statesText(row) }}</td>
              <!-- the cards' actions: a new link at once, the rest in the menu -->
              <td class="fwcmp-table__rowactions" :data-label="tr('Actions')">
                <div class="fwcmp-table__rowactionsbox">
                  <button
                    type="button"
                    class="fwcmp-action"
                    :aria-label="tr('NewLinkFor', label(row))"
                    @click="$emit('new-link', row)"
                  >{{ tr('NewLink') }}</button>
                  <ActionMenu
                    floating
                    :items="menuItems(row)"
                    :label="tr('MoreActionsOf', label(row))"
                    @select="select(row, $event)"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { ContentTable, translate } from 'CoreHome';
import ActionMenu, { ActionMenuItem } from './ActionMenu.vue';
import { CampaignRow } from './api';
import { campaignPageUrl, tableSort } from './campaignPage';
import { goalPercent, goalSetText } from './goal';
import { countsAlso, qualityUrl } from './spellings';
import shortDay from './shortDay';
import { startUrl, statusKey } from './workspaceStatus';

const PREFIX = 'FeinwerkCampaignManager_';

function lang(): string | undefined {
  return document.documentElement.lang || undefined;
}

export default defineComponent({
  props: {
    rows: { type: Array as PropType<CampaignRow[]>, required: true },
    /** the website's currency code (ISO 4217), for revenue */
    currency: { type: String, default: '' },
    canWrite: { type: Boolean, default: false },
    /** the campaign an archive or restore is running for ('' for none) */
    busy: { type: String, default: '' },
    /** the group of values only Matomo counted is open (one state for both views) */
    reportOpen: { type: Boolean, default: false },
    /** Matomo's visitor log of a campaign (the overview builds it with the period of the page) */
    analyseUrl: { type: Function as PropType<(row: CampaignRow) => string>, required: true },
  },
  emits: ['new-link', 'details', 'archive', 'toggle-report'],
  components: {
    ActionMenu,
  },
  directives: {
    ContentTable,
  },
  computed: {
    /** the sort column ('' keeps the API's order), kept while a campaign page is open */
    sortKey(): string {
      return tableSort.key;
    },
    sortDesc(): boolean {
      return tableSort.desc;
    },
    /** columns every row would leave empty are not shown */
    show(): { period: boolean, goal: boolean, links: boolean } {
      return {
        period: this.rows.some((r) => !!(r.startDate || r.endDate)),
        goal: this.rows.some((r) => !!r.goal || !!this.goalSet(r)),
        links: this.rows.some((r) => r.activeLinks > 0),
      };
    },
    columns(): { key: string, label: string, num: boolean }[] {
      // key, label key, a number column, shown
      const all: [string, string, boolean, boolean][] = [
        ['name', 'FieldCampaign', false, true],
        ['phase', 'LinkStatusHead', false, true],
        ['period', 'CampaignPeriod', false, this.show.period],
        ['visits', 'Visits', true, true],
        ['conversions', 'Conversions', true, true],
        ['revenue', 'Revenue', true, true],
        ['goal', 'GoalProgressHead', false, this.show.goal],
        ['links', 'Links', false, this.show.links],
      ];
      return all.filter((c) => c[3])
        .map(([key, label, num]) => ({ key, label: this.tr(label), num }));
    },
    /** planned campaigns, then the folded values only Matomo counted, each sorted */
    tableGroups(): { key: string, rows: CampaignRow[] }[] {
      const rows = [...this.rows];
      if (this.sortKey) {
        const order = ['running', 'preparing', 'ended', 'archived'];
        const value = (r: CampaignRow): string | number => {
          switch (this.sortKey) {
            case 'name': return this.label(r).toLowerCase();
            case 'phase': return order.indexOf(r.phase);
            case 'period': return r.startDate || r.endDate || '';
            case 'visits': return r.period.visits;
            case 'conversions': return r.period.conversions;
            case 'revenue': return r.period.revenue;
            case 'goal': return r.goal && r.goal.progress !== null ? r.goal.progress : -1;
            default: return r.activeLinks;
          }
        };
        rows.sort((a, b) => {
          const va = value(a);
          const vb = value(b);
          const cmp = typeof va === 'number' && typeof vb === 'number'
            ? va - vb : `${va}`.localeCompare(`${vb}`);
          return this.sortDesc ? -cmp : cmp;
        });
      }
      const planned = rows.filter((r) => r.source !== 'report');
      return [
        {
          key: 'planned',
          // without a chosen sort the campaigns with a warning come first, as in the cards
          rows: this.sortKey ? planned : [
            ...planned.filter((r) => r.warnings.length > 0),
            ...planned.filter((r) => r.warnings.length === 0),
          ],
        },
        { key: 'report', rows: rows.filter((r) => r.source === 'report') },
      ].filter((g) => g.rows.length > 0);
    },
  },
  methods: {
    statusKey,
    countsAlso,
    qualityUrl,
    ariaSort(key: string): 'ascending' | 'descending' | undefined {
      if (this.sortKey !== key) {
        return undefined;
      }
      return this.sortDesc ? 'descending' : 'ascending';
    },
    /** a click on a column head: sort by it, again to turn the order; numbers start high */
    sortBy(key: string) {
      if (tableSort.key === key) {
        tableSort.desc = !tableSort.desc;
      } else {
        tableSort.key = key;
        tableSort.desc = ['visits', 'conversions', 'revenue', 'goal', 'links'].includes(key);
      }
    },
    tr(key: string, ...args: string[]): string {
      return translate(PREFIX + key, ...args);
    },
    label(row: CampaignRow): string {
      return row.name || row.campaign;
    },
    number(value: number): string {
      return new Intl.NumberFormat(lang()).format(value);
    },
    /** as Matomo shows money: no decimals for whole amounts, exactly two otherwise */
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
      return shortDay(iso);
    },
    /** no dates leave the cell empty (the phrase would repeat on most rows) */
    tablePeriodText(row: CampaignRow): string {
      if (row.startDate && row.endDate) {
        return this.tr('FromTo', this.day(row.startDate), this.day(row.endDate));
      }
      if (row.startDate) {
        // a start still to come reads "from", not "since"
        return this.tr(row.phase === 'preparing' ? 'StartsOn' : 'Since', this.day(row.startDate));
      }
      return row.endDate ? this.tr('Until', this.day(row.endDate)) : '';
    },
    percent(row: CampaignRow): number {
      return goalPercent(row.goal);
    },
    goalSet(row: CampaignRow): string {
      return goalSetText(row, this);
    },
    statesText(row: CampaignRow): string {
      const states = row.linkStates || { draft: 0, live: 0, ended: 0 };
      const parts: string[] = [];
      const names = [['live', 'Live'], ['draft', 'Draft'], ['ended', 'Ended']] as const;
      names.forEach(([key, name]) => {
        const n = states[key];
        if (n > 0) {
          parts.push(n === 1
            ? this.tr(`LinkState${name}One`)
            : this.tr(`LinkState${name}Many`, `${n}`));
        }
      });
      return parts.join(', ');
    },
    pageUrl(campaign: string): string {
      return campaignPageUrl(campaign);
    },
    /** a row's menu: details, the visitor log, archive or restore, as on the cards */
    menuItems(row: CampaignRow): ActionMenuItem[] {
      const items: ActionMenuItem[] = [];
      if (this.canWrite) {
        items.push({
          key: 'details',
          label: row.hasDetails ? this.tr('EditDetails') : this.tr('AddDetails'),
        });
      }
      items.push({ key: 'analyse', label: this.tr('AnalyseInMatomo'), href: this.analyseUrl(row) });
      // a workspace campaign that is not live is started in the app, as from its card
      const start = startUrl(row);
      if (start) {
        items.push({
          key: 'start', label: this.tr('PlatformStartCampaign'), href: start, external: true,
        });
      }
      if (this.canWrite && row.hasDetails && this.busy !== row.campaign) {
        items.push({
          key: 'archive',
          label: row.phase === 'archived' ? this.tr('Restore') : this.tr('Archive'),
        });
      }
      return items;
    },
    select(row: CampaignRow, key: string) {
      if (key === 'details') {
        this.$emit('details', row);
      } else if (key === 'archive') {
        this.$emit('archive', row);
      }
    },
  },
});
</script>
