<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  A campaign's page where Matomo counts only the campaign and none of its links apart: says why,
  and what gives numbers per link. Without Marketing Campaigns Reporting it is the plugin (super
  users get its Marketplace page); with it the links lack a link ID, which only new links get.
-->
<template>
  <div class="fwcmp-hint">
    <template v-if="mcrActive">{{ tr('PerLinkNoIds') }}</template>
    <template v-else>
      {{ tr('PerLinkCampaignOnly') }}
      <a v-if="marketplaceUrl" :href="marketplaceUrl">{{ tr('ChecklistMcrAction') }}</a>
      <template v-else>{{ tr('ChecklistMcrAskSuperUser') }}</template>
    </template>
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
  },
  methods: {
    tr(key: string): string {
      return translate(`FeinwerkCampaignManager_${key}`);
    },
  },
});
</script>
