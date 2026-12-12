<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The form for one template in the template editor: its fields, Save and Cancel, Delete for an own
  template, and in their place the question before typed values are dropped or a template is
  deleted. It only shows and asks; the editor saves.
-->
<template>
  <form class="fwcmp-tpl__form" novalidate @submit.prevent="$emit('save')">
    <TemplateFields
      :model-value="modelValue"
      :errors="errors"
      :shipped-label="shippedLabel"
      :id-prefix="idPrefix"
      :busy="busy"
      @update:model-value="$emit('update:modelValue', $event)"
    />
    <div v-if="saveError" class="fwcmp-msg fwcmp-msg--error" role="alert">{{ saveError }}</div>
    <div v-if="question" class="fwcmp-confirm" role="group">
      <span>{{ questionText }}</span>
      <button
        type="button"
        class="btn fwcmp-primary"
        :disabled="busy"
        @click="$emit('answer', true)"
      >{{ tr(question === 'delete' ? 'TemplateDelete' : 'TemplateDiscardYes') }}</button>
      <button
        type="button"
        class="btn btn-outline fwcmp-confirm__no"
        :disabled="busy"
        @click="$emit('answer', false)"
      >{{ tr(question === 'delete' ? 'Cancel' : 'TemplateKeepEditing') }}</button>
    </div>
    <div v-else class="fwcmp-tpl__formactions">
      <button
        type="submit"
        class="btn fwcmp-primary"
        :disabled="busy"
      >{{ tr(isNew ? 'TemplateAdd' : 'TemplateSave') }}</button>
      <button type="button" class="btn btn-outline" :disabled="busy" @click="$emit('cancel')">
        {{ tr('Cancel') }}
      </button>
      <button
        v-if="deletable"
        type="button"
        class="fwcmp-linkbutton fwcmp-tpl__delete"
        :disabled="busy"
        @click="$emit('ask-delete')"
      >{{ tr('TemplateDeleteThis') }}</button>
    </div>
  </form>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import { TemplateInput } from './api';
import TemplateFields from './TemplateFields.vue';
import { TemplateErrors } from './templateRules';

const PREFIX = 'FeinwerkCampaignManager_';

export default defineComponent({
  components: { TemplateFields },
  props: {
    modelValue: { type: Object as PropType<TemplateInput>, required: true },
    errors: { type: Object as PropType<TemplateErrors>, required: true },
    saveError: { type: String, default: '' },
    /** a shipped template's own name ('' for an own template, which needs a name) */
    shippedLabel: { type: String, default: '' },
    idPrefix: { type: String, required: true },
    /** the saved name of the template, for the delete question */
    name: { type: String, default: '' },
    isNew: { type: Boolean, default: false },
    deletable: { type: Boolean, default: false },
    busy: { type: Boolean, default: false },
    question: { type: String as PropType<'' | 'discard' | 'delete'>, default: '' },
  },
  emits: ['update:modelValue', 'save', 'cancel', 'ask-delete', 'answer'],
  computed: {
    questionText(): string {
      return this.question === 'delete' ? this.tr('TemplateDeleteConfirm', this.name)
        : this.tr('TemplateDiscard');
    },
  },
  methods: {
    tr(key: string, ...args: string[]): string {
      return translate(PREFIX + key, ...args);
    },
  },
});
</script>
