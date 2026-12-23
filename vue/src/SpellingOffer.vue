<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  On a campaign's card: the visits Matomo counts under other spellings of the campaign, and the
  button that counts them together; after that what has changed, with the way back in its place.
-->
<template>
  <div class="fwcmp-offer">
    <template v-if="joined">
      <span id="fwcmp-offer-done">{{ tr('TogetherDone', campaign) }}</span>
      <button
        type="button"
        class="fwcmp-linkbutton"
        :aria-disabled="busy ? 'true' : 'false'"
        aria-describedby="fwcmp-offer-done"
        @click="$emit('undo')"
      >{{ tr('Undo') }}</button>
    </template>
    <template v-else-if="spellings.length > 0">
      <span>{{ text }}</span>
      <button
        type="button"
        class="fwcmp-action"
        :aria-disabled="busy ? 'true' : 'false'"
        :aria-label="tr('CountTogetherOf', campaign)"
        @click="$emit('join')"
      >{{ tr('CountTogether') }}</button>
    </template>
    <span v-if="saving" class="fwcmp-offer__saving" aria-hidden="true">…</span>
    <div v-if="failed" class="fwcmp-msg fwcmp-msg--error" role="alert">{{ failed }}</div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import { nameList } from './spellings';

export default defineComponent({
  props: {
    /** the spelling the others count under */
    campaign: { type: String, required: true },
    /** the other spellings, and their visits in the period; none: only what failed is said */
    spellings: { type: Array as PropType<string[]>, default: () => [] },
    visits: { type: Number, default: 0 },
    /** they count together since the last click */
    joined: { type: Boolean, default: false },
    /** a change is being saved, here or on another card: no second click */
    busy: { type: Boolean, default: false },
    /** this card's change is being saved */
    saving: { type: Boolean, default: false },
    failed: { type: String, default: '' },
  },
  emits: ['join', 'undo'],
  computed: {
    text(): string {
      const names = nameList(this.spellings.map((v) => this.tr('Quoted', v)), this.tr);
      return this.visits === 1
        ? this.tr('OtherSpellingsOne', names)
        : this.tr(
          'OtherSpellingsMany',
          new Intl.NumberFormat(document.documentElement.lang || undefined).format(this.visits),
          names,
        );
    },
  },
  methods: {
    tr(key: string, ...args: string[]): string {
      return translate(`FeinwerkCampaignManager_${key}`, ...args);
    },
  },
});
</script>
