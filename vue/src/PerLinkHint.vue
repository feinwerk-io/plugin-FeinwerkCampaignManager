<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  A campaign's page where Matomo counts none of its links apart, or only some of them: says why,
  and what gives numbers per link. Without Marketing Campaigns Reporting it is the plugin (super
  users get its Marketplace page); with it the links lack a link ID, which only new links get.
-->
<template>
  <div class="fwcmp-hint">
    {{ reason }}
    <a
      v-if="!mcrActive && marketplaceUrl"
      :href="marketplaceUrl"
    >{{ tr('ChecklistMcrAction') }}</a>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { translate } from 'CoreHome';

export default defineComponent({
  props: {
    /** Marketing Campaigns Reporting is active: it counts link IDs */
    mcrActive: { type: Boolean, default: false },
    /** the plugin's page in Matomo's Marketplace for super users ('' for everyone else) */
    marketplaceUrl: { type: String, default: '' },
    /** links without numbers of their own next to links with them, of all; 0: no link has them */
    without: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
  },
  computed: {
    reason(): string {
      const why = this.without
        ? [this.tr('PerLinkSome', this.without, this.total),
          this.tr(this.mcrActive ? 'PerLinkSomeNoIds' : 'PerLinkSomeNoPlugin')]
        : [this.tr(this.mcrActive ? 'PerLinkNoIds' : 'PerLinkCampaignOnly')];
      if (!this.mcrActive && !this.marketplaceUrl) {
        why.push(this.tr('ChecklistMcrAskSuperUser'));
      }
      return why.join(' ');
    },
  },
  methods: {
    tr(key: string, ...args: (string|number)[]): string {
      return translate(`FeinwerkCampaignManager_${key}`, ...args.map(String));
    },
  },
});
</script>
