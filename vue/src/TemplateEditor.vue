<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The side panel where a website's admins change the link builder's templates (getTemplates,
  addTemplate, updateTemplate, deleteTemplate, resetTemplates): rename, change source, medium and
  suggested sources, hide and show, add own ones, reset to the shipped set. Every action saves at
  once; "changed" carries the templates the builder shows. One form or question is open at a time;
  Escape ends the question first, then the form, then the panel, and typed values only go with
  Cancel or after a question. After a call without an answer (a dropped connection) the list tells
  whether the change arrived all the same.
-->
<template>
  <SidePanel
    :open="open"
    :title="tr('TemplatesTitle')"
    :close-label="tr('Close')"
    size="narrow"
    scope-class="fwcmp-builder"
    @update:open="close"
  >
    <!-- Escape of an open question or form is not the panel's; all controls can take the focus -->
    <!-- eslint-disable-next-line vuejs-accessibility/no-static-element-interactions -->
    <div class="fwcmp-tpl" @keydown.esc="onEscape">
      <p class="fwcmp-hint">{{ tr('TemplatesIntro') }}</p>
      <p class="fwcmp-sr-only" role="status">{{ announcement }}</p>
      <div v-if="loading" class="fwcmp-hint" role="status">{{ tr('TemplatesLoading') }}</div>
      <div v-else-if="loadError" class="fwcmp-msg fwcmp-msg--error" role="alert">
        {{ loadError }}
        <button type="button" class="btn btn-outline fwcmp-retry" @click="load">
          {{ tr('Retry') }}
        </button>
      </div>
      <template v-else>
        <TemplateForm
          v-if="editing === NEW"
          v-model="draft"
          class="fwcmp-tpl__new"
          :errors="errors"
          :save-error="saveError"
          :busy="busy"
          :question="formQuestion"
          is-new
          id-prefix="fwcmp-tpl-new"
          @save="save"
          @cancel="cancelEdit"
          @answer="answer"
        />
        <div v-else-if="ownCount >= maxOwn" class="fwcmp-hint">
          {{ tr('TemplatesFull', `${maxOwn}`) }}
        </div>
        <button
          v-else
          type="button"
          class="btn btn-outline fwcmp-tpl__add"
          :disabled="locked"
          @click="startNew"
        >{{ tr('TemplateAddOwn') }}</button>
        <ul class="fwcmp-tpl__list">
          <li
            v-for="t in templates"
            :key="t.key"
            class="fwcmp-tpl__item"
            :class="{ 'is-hidden': t.hidden }"
          >
            <TemplateForm
              v-if="editing === t.key"
              v-model="draft"
              :errors="errors"
              :save-error="saveError"
              :busy="busy"
              :question="formQuestion"
              :name="t.label"
              :deletable="!t.builtIn"
              :shipped-label="t.builtIn ? shippedLabel(t) : ''"
              :id-prefix="`fwcmp-tpl-${t.key}`"
              @save="save"
              @cancel="cancelEdit"
              @ask-delete="ask('delete')"
              @answer="answer"
            />
            <template v-else>
              <div class="fwcmp-tpl__row">
                <div class="fwcmp-tpl__text">
                  <div class="fwcmp-tpl__head">
                    <span class="fwcmp-tpl__label">{{ t.label }}</span>
                    <span v-if="t.hidden" class="fwcmp-badge">{{ tr('TemplateHidden') }}</span>
                    <span v-else-if="!t.builtIn" class="fwcmp-badge">{{ tr('TemplateOwn') }}</span>
                    <span
                      v-else-if="t.changed"
                      class="fwcmp-badge"
                    >{{ tr('TemplateChanged') }}</span>
                  </div>
                  <div class="fwcmp-tpl__values">{{ hint(t) }}</div>
                </div>
                <!-- while a form is open the other rows only show what there is -->
                <div v-if="editing === ''" class="fwcmp-tpl__actions">
                  <button
                    :id="`fwcmp-tpl-${t.key}-edit`"
                    type="button"
                    class="fwcmp-action"
                    :aria-label="tr('TemplateEditOf', t.label)"
                    :disabled="locked"
                    @click="startEdit(t)"
                  >{{ tr('Edit') }}</button>
                  <button
                    :id="`fwcmp-tpl-${t.key}-hide`"
                    type="button"
                    class="fwcmp-action"
                    :aria-label="tr(t.hidden ? 'TemplateShowOf' : 'TemplateHideOf', t.label)"
                    :disabled="locked"
                    @click="toggleHidden(t)"
                  >{{ tr(t.hidden ? 'TemplateShow' : 'TemplateHide') }}</button>
                </div>
              </div>
              <div
                v-if="rowError.key === t.key"
                class="fwcmp-msg fwcmp-msg--error"
                role="alert"
              >{{ rowError.text }}</div>
            </template>
          </li>
        </ul>
      </template>
    </div>
    <template #footer>
      <!-- eslint-disable-next-line vuejs-accessibility/no-static-element-interactions -->
      <div
        v-if="question === 'reset'"
        class="fwcmp-confirm"
        role="group"
        @keydown.esc="onEscape"
      >
        <span>{{ tr('TemplatesResetConfirm') }}</span>
        <button type="button" class="btn fwcmp-primary" :disabled="busy" @click="reset">
          {{ tr('TemplatesResetYes') }}
        </button>
        <button
          type="button"
          class="btn btn-outline fwcmp-confirm__no"
          :disabled="busy"
          @click="answer(false)"
        >{{ tr('Cancel') }}</button>
      </div>
      <template v-else>
        <button
          v-if="anyChange && !loadError"
          type="button"
          class="btn btn-outline fwcmp-tpl__reset"
          :disabled="locked || loading"
          @click="ask('reset')"
        >{{ tr('TemplatesReset') }}</button>
        <button type="button" class="btn btn-outline" @click="close">{{ tr('Close') }}</button>
      </template>
      <div v-if="resetError" class="fwcmp-msg fwcmp-msg--error" role="alert">{{ resetError }}</div>
    </template>
  </SidePanel>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { translate } from 'CoreHome';
import SidePanel from './SidePanel.vue';
import TemplateForm from './TemplateForm.vue';
import {
  addTemplate, deleteTemplate, fetchTemplates, resetTemplates, setTemplateHidden, Template,
  TemplateInput, updateTemplate,
} from './api';
import plainText from './plainText';
import { PATIENCE_WRITING, within } from './platformLink';
import {
  checkTemplate, cleanValue, sameTemplate, sameValues, TemplateErrors, TemplateField,
} from './templateRules';

const PREFIX = 'FeinwerkCampaignManager_';
const NEW = '#new';
const MAX_OWN = 12;

type Question = '' | 'discard' | 'delete' | 'reset';

interface State {
  templates: Template[];
  loading: boolean;
  loadError: string;
  /** the key of the template being edited, NEW for a new one, '' for none */
  editing: string;
  draft: TemplateInput;
  /** the draft as it was opened: a change is asked about before it is dropped */
  opened: string;
  errors: TemplateErrors;
  saveError: string;
  rowError: { key: string; text: string };
  busy: boolean;
  /** counts the answers that set the list: an older one that comes late is ignored */
  seq: number;
  question: Question;
  /** "discard" was asked by closing the panel, not by leaving the form */
  closing: boolean;
  resetError: string;
  announcement: string;
  NEW: string;
  maxOwn: number;
}

function emptyDraft(): TemplateInput {
  return {
    label: '', source: '', medium: '', sources: [],
  };
}

/** no answer within the time limit, or one without a sentence */
function isLost(e: Error): boolean {
  const text = plainText(e && e.message ? e.message : '').trim();
  return text === '' || /^no_answer\b/.test(text);
}

/** differs from the shipped set */
function isChanged(t: Template): boolean {
  return !t.builtIn || !!t.hidden || !!t.changed;
}

export default defineComponent({
  components: { SidePanel, TemplateForm },
  props: {
    open: { type: Boolean, required: true },
    idSite: { type: Number, required: true },
  },
  emits: ['update:open', 'changed'],
  data(): State {
    return {
      templates: [],
      loading: false,
      loadError: '',
      editing: '',
      draft: emptyDraft(),
      opened: '',
      errors: {},
      saveError: '',
      rowError: { key: '', text: '' },
      busy: false,
      seq: 0,
      question: '',
      closing: false,
      resetError: '',
      announcement: '',
      NEW,
      maxOwn: MAX_OWN,
    };
  },
  computed: {
    ownCount(): number {
      return this.templates.filter((t) => !t.builtIn).length;
    },
    /** one open form or question at a time: the other actions wait */
    locked(): boolean {
      return this.busy || this.editing !== '' || this.question !== '';
    },
    formQuestion(): '' | 'discard' | 'delete' {
      return this.question === 'reset' ? '' : this.question;
    },
    /** not behind the loading line or a failed load */
    formInSight(): boolean {
      return !this.loading && this.loadError === '';
    },
    dirty(): boolean {
      return this.editing !== '' && this.formInSight
        && JSON.stringify(this.draft) !== this.opened;
    },
    /** something differs from the shipped set: only then is there anything to reset */
    anyChange(): boolean {
      return this.templates.some(isChanged);
    },
  },
  watch: {
    /** a corrected field loses its error; source and medium are checked together */
    draft(now: TemplateInput, before: TemplateInput) {
      const errors = { ...this.errors };
      if (now.label !== before.label) {
        delete errors.label;
      }
      if (now.source !== before.source || now.medium !== before.medium) {
        delete errors.source;
        delete errors.medium;
      }
      if (now.sources.join() !== before.sources.join()) {
        delete errors.sources;
      }
      this.errors = errors;
    },
    open(isOpen: boolean) {
      if (isOpen) {
        this.load();
      } else if (!this.busy && this.formInSight) {
        // while a change is on its way its form stays: if it fails, it is there with its error;
        // so does one behind the loading line or a failed load, which nobody could see or leave
        this.leaveForm();
        this.rowError = { key: '', text: '' };
        this.resetError = '';
      }
    },
  },
  mounted() {
    if (this.open) {
      this.load();
    }
  },
  methods: {
    tr(key: string, ...args: string[]): string {
      return translate(PREFIX + key, ...args);
    },
    /** the close button, the dimmed page, Escape with nothing open */
    close() {
      if (this.dirty && !this.busy) {
        this.closing = true;
        this.ask('discard');
        return;
      }
      this.$emit('update:open', false);
    },
    onEscape(event: KeyboardEvent) {
      if (!this.formInSight || (this.question === '' && this.editing === '')) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (this.busy) {
        return;
      }
      if (this.question !== '') {
        this.answer(false);
      } else if (this.dirty) {
        this.closing = false;
        this.ask('discard');
      } else {
        this.cancelEdit();
      }
    },
    load() {
      this.loading = true;
      this.loadError = '';
      this.seq += 1;
      const { seq } = this;
      within(fetchTemplates(this.idSite, true)).then((templates) => {
        if (seq === this.seq) {
          this.templates = templates;
          this.loading = false;
          this.dropGoneForm();
        }
      }).catch(() => {
        if (seq === this.seq) {
          this.loadError = this.tr('LoadFailed');
          this.loading = false;
        }
      });
    },
    hint(t: Template): string {
      return t.source === '' ? this.tr('TemplateMediumOnly', t.medium)
        : [t.source, t.medium].join(' / ');
    },
    shippedLabel(t: Template): string {
      return this.tr(`Template_${t.key}`);
    },
    focus(selector: string) {
      this.$nextTick(() => {
        const el = document.querySelector(`.fwcmp-sidepanel ${selector}`) as HTMLElement | null;
        if (el) {
          el.focus();
        }
      });
    },
    startEdit(t: Template) {
      this.openForm(t.key, {
        label: t.label, source: t.source, medium: t.medium, sources: [...t.sources],
      });
      this.focus(`#fwcmp-tpl-${t.key}-label`);
    },
    startNew() {
      this.openForm(NEW, emptyDraft());
      this.focus('#fwcmp-tpl-new-label');
    },
    openForm(key: string, draft: TemplateInput) {
      this.editing = key;
      this.draft = draft;
      this.opened = JSON.stringify(draft);
      this.errors = {};
      this.saveError = '';
      this.rowError = { key: '', text: '' };
    },
    leaveForm() {
      this.editing = '';
      this.question = '';
      this.errors = {};
      this.saveError = '';
    },
    cancelEdit() {
      const was = this.editing;
      this.leaveForm();
      this.focus(was === NEW ? '.fwcmp-tpl__add' : `#fwcmp-tpl-${was}-edit`);
    },
    /** the question takes the place of the actions, the focus goes to the safe answer */
    ask(question: Question) {
      this.resetError = '';
      this.question = question;
      this.focus('.fwcmp-confirm__no');
    },
    answer(yes: boolean) {
      const { question } = this;
      if (yes && question === 'delete') {
        this.remove();
        return;
      }
      this.question = '';
      if (yes && this.closing) {
        this.leaveForm();
        this.$emit('update:open', false);
      } else if (yes) {
        this.cancelEdit();
      } else if (question === 'reset') {
        this.focus('.fwcmp-tpl__reset');
      } else if (question === 'delete') {
        this.focus('.fwcmp-tpl__delete');
      } else {
        this.focus('.fwcmp-tpl__form input');
      }
    },
    /**
     * A change and its answer. When the answer is lost (a dropped connection), the list read again
     * tells whether the change arrived all the same; the editor stays busy until then, so nothing
     * else can happen in between.
     */
    change(
      call: Promise<Template[]>,
      arrived: (templates: Template[]) => boolean,
    ): Promise<Template[]> {
      return within(call, PATIENCE_WRITING).catch((e: Error) => {
        if (!isLost(e)) {
          throw e;
        }
        return within(fetchTemplates(this.idSite, true)).then((templates) => {
          if (!arrived(templates)) {
            throw e;
          }
          return templates;
        });
      });
    },
    /** the server's sentence, the general one when there was no answer */
    failed(e: Error): string {
      return isLost(e) ? this.tr('TemplateSaveFailed') : plainText(e.message).trim();
    },
    /** the template whose form is open is no longer there (deleted elsewhere or after all) */
    dropGoneForm() {
      if (this.editing !== '' && this.editing !== NEW
        && !this.templates.some((t) => t.key === this.editing)) {
        this.leaveForm();
      }
    },
    applied(templates: Template[], message: string) {
      this.seq += 1;
      this.loading = false;
      this.loadError = '';
      this.templates = templates;
      this.announcement = message;
      this.$emit('changed', templates.filter((t) => !t.hidden));
    },
    /** a disabled button takes no focus: free the buttons first */
    done(selector: string) {
      this.busy = false;
      this.focus(selector);
    },
    save() {
      const key = this.editing === NEW ? '' : this.editing;
      this.errors = checkTemplate(this.draft, key, this.templates, (k, ...a) => this.tr(k, ...a));
      if (Object.keys(this.errors).length) {
        const order: TemplateField[] = ['label', 'source', 'medium', 'sources'];
        const first = order.find((f) => this.errors[f]);
        this.focus(`#fwcmp-tpl-${key || 'new'}-${first}`);
        return;
      }
      const { draft } = this;
      const known = this.templates.map((t) => t.key);
      // the saved one when the answer is lost: the same values under this key, or a new key
      const edited = this.templates.find((t) => t.key === key);
      const shipped = edited && edited.builtIn ? this.shippedLabel(edited) : '';
      const arrived = (templates: Template[]) => templates.some(
        (t) => sameTemplate(t, draft, shipped) && (key ? t.key === key : !known.includes(t.key)),
      );
      this.busy = true;
      this.saveError = '';
      const call = key ? updateTemplate(this.idSite, key, this.changes(key))
        : addTemplate(this.idSite, draft);
      this.change(call, arrived).then((templates) => {
        this.applied(templates, this.tr('TemplateSaved'));
        this.leaveForm();
        const added = templates.find((t) => !known.includes(t.key));
        this.done(`#fwcmp-tpl-${key || (added ? added.key : '')}-edit`);
      }).catch((e: Error) => {
        this.saveError = this.failed(e);
        this.done('.fwcmp-tpl__form button[type="submit"]');
      });
    },
    /**
     * What to send for a template: its name only when it was changed, and the shipped name as ''.
     * So a shipped template keeps its translated name in every language.
     */
    changes(key: string): Partial<TemplateInput> {
      const { label, ...values } = this.draft;
      const t = this.templates.find((x) => x.key === key);
      if (t && t.label === label) {
        return values;
      }
      const shipped = !!t && !!t.builtIn && cleanValue(label) === this.shippedLabel(t);
      return { ...values, label: shipped ? '' : label };
    },
    toggleHidden(t: Template) {
      const button = `#fwcmp-tpl-${t.key}-hide`;
      this.rowError = { key: '', text: '' };
      const other = t.hidden ? sameValues(t, t.key, this.templates) : null;
      if (other) {
        this.rowError = { key: t.key, text: this.tr('TemplateSameValues', other.label) };
        return;
      }
      this.busy = true;
      const call = setTemplateHidden(this.idSite, t.key, !t.hidden);
      const arrived = (templates: Template[]) => templates.some(
        (x) => x.key === t.key && x.hidden !== t.hidden,
      );
      this.change(call, arrived).then((templates) => {
        this.applied(templates, this.tr(t.hidden ? 'TemplateShown' : 'TemplateHiddenDone', t.label));
      }).catch((e: Error) => {
        this.rowError = { key: t.key, text: this.failed(e) };
      }).finally(() => {
        this.done(button);
      });
    },
    /** the own template whose form is open */
    remove() {
      const key = this.editing;
      const t = this.templates.find((x) => x.key === key);
      this.busy = true;
      this.saveError = '';
      this.change(
        deleteTemplate(this.idSite, key),
        (templates) => !templates.some((x) => x.key === key),
      ).then((templates) => {
        this.applied(templates, this.tr('TemplateDeleted', t ? t.label : key));
        this.leaveForm();
        this.done('.fwcmp-tpl__add');
      }).catch((e: Error) => {
        this.question = '';
        this.saveError = this.failed(e);
        this.done('.fwcmp-tpl__delete');
      });
    },
    reset() {
      this.busy = true;
      this.rowError = { key: '', text: '' };
      this.change(
        resetTemplates(this.idSite),
        (templates) => !templates.some(isChanged),
      ).then((templates) => {
        this.applied(templates, this.tr('TemplatesResetDone'));
        this.leaveForm();
        this.done('.fwcmp-tpl__add');
      }).catch((e: Error) => {
        this.question = '';
        this.resetError = this.failed(e);
        this.done('.fwcmp-tpl__reset');
      });
    },
  },
});
</script>
