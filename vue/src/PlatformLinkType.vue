<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The connected link builder's step 4: the link type (link only, short link, short link and QR
  code) as one choice. A workspace without short links has one type, so no step. While the
  workspace is asked, or where it cannot be used for this website, a quiet line stands here.
-->
<template>
  <section v-if="store.ready && store.types.length > 1" class="fwcmp-step fwcmp-platformlink">
    <h3 class="fwcmp-step__title">
      <span class="fwcmp-step__no" aria-hidden="true">4</span>{{ tr('PlatformLinkType') }}
    </h3>
    <div class="fwcmp-platformlink__types">
      <SegmentedSwitch
        :model-value="store.linkType"
        :options="options"
        :label="tr('PlatformLinkType')"
        @update:model-value="store.setLinkType($event)"
      />
    </div>
  </section>
  <div v-else-if="store.loading" class="fwcmp-platformlink__off">
    <ActivityIndicator :loading="true" />
  </div>
  <!-- a website the workspace does not have: a lasting state, not an error (UI review F1) -->
  <div
    v-else-if="store.reason === 'no_website'"
    class="fwcmp-hint fwcmp-platformlink__off"
  >
    {{ store.error }}
    <a
      v-if="appUrl"
      :href="appUrl"
      target="_blank"
      rel="noopener noreferrer"
    >{{ tr('PlatformOpen') }}</a>
  </div>
  <!-- the workspace could not be asked: the builder works without it, so a quiet line -->
  <div
    v-else-if="store.error"
    class="fwcmp-hint fwcmp-platformlink__off fwcmp-platformlink__failed"
    role="status"
  >
    {{ store.error }} {{ tr('PlatformLinkMeanwhile') }}
    <button
      v-if="store.passing"
      type="button"
      class="fwcmp-linkbutton fwcmp-retry"
      @click="retry"
    >{{ tr('Retry') }}</button>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { ActivityIndicator, translate } from 'CoreHome';
import { LinkType, PlatformLink } from './platformLink';
import SegmentedSwitch, { SegmentedOption } from './SegmentedSwitch.vue';

const PREFIX = 'FeinwerkCampaignManager_';

export default defineComponent({
  components: { ActivityIndicator, SegmentedSwitch },
  props: {
    store: { type: Object as PropType<PlatformLink>, required: true },
    /** the workspace in the app (status links.app): a website gets its address there */
    appUrl: { type: String, default: '' },
    /** the builder's campaign field: it takes the focus of a Retry that goes */
    inputId: { type: String, required: true },
  },
  computed: {
    options(): SegmentedOption[] {
      return this.store.types.map((t: LinkType) => ({
        value: t, label: this.tr(`PlatformLinkType_${t}`),
      }));
    },
  },
  methods: {
    tr(key: string, ...args: string[]): string {
      return translate(PREFIX + key, ...args);
    },
    retry() {
      const input = document.getElementById(this.inputId);
      if (input) {
        input.focus();
      }
      this.store.load();
    },
  },
});
</script>
