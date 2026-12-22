<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Says what a click has just changed, in the place of the card it changed, with the way back. It
  takes the focus from the button that is gone, so the page stays where it is.
-->
<template>
  <li class="fwcmp-card fwcmp-undo">
    <span id="fwcmp-undo-text">{{ text }}</span>
    <button
      ref="undo"
      type="button"
      class="fwcmp-linkbutton"
      :aria-disabled="busy ? 'true' : 'false'"
      aria-describedby="fwcmp-undo-text"
      @click="$emit('undo')"
    >{{ undoLabel }}</button>
    <ActivityIndicator :loading="saving" />
    <div v-if="failed" class="fwcmp-msg fwcmp-msg--error" role="alert">{{ failed }}</div>
  </li>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { ActivityIndicator } from 'CoreHome';

export default defineComponent({
  components: { ActivityIndicator },
  props: {
    text: { type: String, required: true },
    undoLabel: { type: String, required: true },
    /** a change is being saved, here or elsewhere: no second click */
    busy: { type: Boolean, default: false },
    /** the way back is being saved */
    saving: { type: Boolean, default: false },
    failed: { type: String, default: '' },
  },
  emits: ['undo'],
  mounted() {
    (this.$refs.undo as HTMLElement).focus();
  },
});
</script>
