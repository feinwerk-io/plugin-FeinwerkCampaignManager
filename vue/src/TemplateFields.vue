<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The fields of one template in the template editor: name, source, medium and suggested sources,
  each with its hint and its error.
-->
<template>
  <div class="fwcmp-tpl__fields">
    <div v-for="f in fields" :key="f.key" class="fwcmp-tpl__field">
      <label class="fwcmp-label" :for="`${idPrefix}-${f.key}`">{{ f.label }}</label>
      <input
        :id="`${idPrefix}-${f.key}`"
        class="fwcmp-input"
        type="text"
        autocomplete="off"
        :value="f.key === 'sources' ? sourcesText : modelValue[f.key]"
        :placeholder="f.placeholder"
        :readonly="busy"
        :aria-invalid="errors[f.key] ? 'true' : 'false'"
        :aria-required="f.required ? 'true' : 'false'"
        :aria-describedby="`${idPrefix}-${f.key}-hint`"
        @input="onInput(f.key, $event)"
      />
      <div :id="`${idPrefix}-${f.key}-hint`" class="fwcmp-tpl__under">
        <div v-if="errors[f.key]" class="fwcmp-msg fwcmp-msg--error">{{ errors[f.key] }}</div>
        <div v-if="f.hint" class="fwcmp-hint">{{ f.hint }}</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import { TemplateInput } from './api';
import { MAX_SUGGESTIONS, splitSources, TemplateErrors } from './templateRules';

const PREFIX = 'FeinwerkCampaignManager_';

type Key = 'label' | 'source' | 'medium' | 'sources';

interface FieldInfo {
  key: Key;
  label: string;
  hint: string;
  placeholder: string;
  required: boolean;
}

export default defineComponent({
  props: {
    modelValue: { type: Object as PropType<TemplateInput>, required: true },
    errors: { type: Object as PropType<TemplateErrors>, required: true },
    /** a shipped template's own name ('' for an own template, which needs a name) */
    shippedLabel: { type: String, default: '' },
    idPrefix: { type: String, required: true },
    /** the values are being saved: what is typed now would be lost */
    busy: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  data() {
    return { sourcesText: this.modelValue.sources.join(', ') };
  },
  computed: {
    fields(): FieldInfo[] {
      return [
        {
          key: 'label',
          label: this.tr('TemplateName'),
          hint: '',
          placeholder: this.shippedLabel,
          required: !this.shippedLabel,
        },
        {
          key: 'source',
          label: this.tr('FieldSource'),
          hint: this.tr('TemplateSourceHint'),
          placeholder: '',
          required: false,
        },
        {
          key: 'medium',
          label: this.tr('FieldMedium'),
          hint: '',
          placeholder: '',
          required: true,
        },
        {
          key: 'sources',
          label: this.tr('TemplateSuggestions'),
          hint: this.tr('TemplateSuggestionsHint', `${MAX_SUGGESTIONS}`),
          placeholder: '',
          required: false,
        },
      ];
    },
  },
  methods: {
    tr(key: string, ...args: string[]): string {
      return translate(PREFIX + key, ...args);
    },
    onInput(key: Key, event: Event) {
      const { value } = event.target as HTMLInputElement;
      if (key === 'sources') {
        this.sourcesText = value;
        this.$emit('update:modelValue', { ...this.modelValue, sources: splitSources(value) });
        return;
      }
      this.$emit('update:modelValue', { ...this.modelValue, [key]: value });
    },
  },
});
</script>
