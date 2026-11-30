<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The connected link builder's step 3, under its campaign field (one campaign field in both modes,
  Peter, 2026-11-29): the field's text finds the workspace's campaigns, one of them is chosen, or a
  new one is made there after a question. One line says what to do and what happens.
-->
<template>
  <div ref="root" class="fwcmp-platformlink__campaign">
    <div :id="hintId" class="fwcmp-hint fwcmp-platformlink__hint" role="status">
      {{ store.campaignHint }}
    </div>
    <div
      v-if="store.campaignError"
      ref="error"
      class="fwcmp-msg fwcmp-msg--error fwcmp-platformlink__error"
      role="alert"
      tabindex="-1"
    >
      {{ store.campaignError }}
      <button
        v-if="store.campaignRetry"
        type="button"
        class="fwcmp-linkbutton fwcmp-retry"
        @click="retry"
      >{{ tr('Retry') }}</button>
    </div>
    <!-- no title on a chip: Matomo 5.0 makes a tooltip of it that stays when the chip goes -->
    <div
      v-if="listed && (store.campaigns.length || offers)"
      class="fwcmp-chips fwcmp-platformlink__matches"
      role="group"
      :aria-label="tr('PlatformLinkMatches')"
    >
      <button
        v-for="c in store.shown"
        :key="c.id"
        type="button"
        class="fwcmp-chip"
        :disabled="store.creatingCampaign"
        :aria-pressed="store.chosen && store.chosen.id === c.id ? 'true' : 'false'"
        @click="store.choose(c)"
      >{{ c.name }} <span class="fwcmp-chip__hint">{{ c.parameter }}</span></button>
      <button
        v-if="offers"
        ref="ask"
        type="button"
        class="fwcmp-chip fwcmp-chip--new"
        @click="ask"
      ><span aria-hidden="true">+ </span>{{ tr('PlatformLinkNewCampaign', store.typed) }}</button>
    </div>
    <!-- a campaign in the workspace is shared with the team: asked first (R51 W5); it stays while
         the campaign is made, so the focus has its place -->
    <div
      v-if="store.confirmingCampaign"
      class="fwcmp-confirm"
      role="group"
      :aria-label="tr('PlatformLinkNewCampaign', store.typed)"
      @keydown.esc.stop.prevent="cancel"
    >
      <span>{{ tr('PlatformCampaignConfirm', store.typed) }}</span>
      <button
        ref="yes"
        type="button"
        class="btn"
        :class="{ 'fwcmp-btn--busy': store.creatingCampaign }"
        :aria-disabled="store.creatingCampaign ? 'true' : 'false'"
        @click="create"
      >{{ tr(store.creatingCampaign ? 'PlatformCampaignCreating'
        : 'PlatformCampaignConfirmYes') }}</button>
      <button
        v-if="!store.creatingCampaign"
        type="button"
        class="btn-flat"
        @click="cancel"
      >{{ tr('Cancel') }}</button>
    </div>
    <div v-if="store.website" class="fwcmp-hint">
      {{ tr('PlatformLinkWebsite', store.website.name) }}
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import { PlatformLink } from './platformLink';

const PREFIX = 'FeinwerkCampaignManager_';

export default defineComponent({
  props: {
    store: { type: Object as PropType<PlatformLink>, required: true },
    /** the builder's campaign field: it gets the focus once a new campaign is chosen */
    inputId: { type: String, required: true },
    /** the id of the line under the field (the field's aria-describedby) */
    hintId: { type: String, required: true },
  },
  computed: {
    /** after a failed search the list answers another text: it is not shown as its answer */
    listed(): boolean {
      return !this.store.campaignError || this.store.answeredFor === this.store.typed;
    },
    offers(): boolean {
      return this.store.offersNew && !this.store.confirmingCampaign;
    },
  },
  methods: {
    tr(key: string, ...args: string[]): string {
      return translate(PREFIX + key, ...args);
    },
    ask() {
      this.store.askCampaign(true);
      this.focusRef('yes');
    },
    cancel() {
      if (!this.store.creatingCampaign) {
        this.store.askCampaign(false);
        this.focusRef('ask');
      }
    },
    create() {
      if (this.store.creatingCampaign) {
        return;
      }
      this.store.createCampaign().then((chosen) => {
        // whoever went on working elsewhere meanwhile keeps the focus there
        if (!this.focusIsHere()) {
          return;
        }
        if (chosen) {
          this.focusInput();
        } else if (this.store.campaignError) {
          this.focusRef('error');
        }
      });
    },
    retry() {
      this.focusInput();
      this.store.search();
    },
    focusIsHere(): boolean {
      const root = this.$refs.root as HTMLElement | undefined;
      const active = document.activeElement;
      return !active || active === document.body || (!!root && root.contains(active));
    },
    focusInput() {
      const input = document.getElementById(this.inputId);
      if (input) {
        input.focus();
      }
    },
    focusRef(name: string) {
      this.$nextTick(() => {
        const el = this.$refs[name] as HTMLElement | undefined;
        if (el) {
          el.focus();
        }
      });
    },
  },
});
</script>
