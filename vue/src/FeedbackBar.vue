<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Feinwerk feedback kit: a question with
  thumbs up and down, sent through the plugin's API method sendFeedback (the Matomo server
  talks to Feinwerk, never the browser), and a support link in a new tab. To reuse it in
  another plugin, change PLUGIN and the "fwcmp-" class prefix; nothing else is plugin specific.
-->
<template>
  <!-- the shared footer layout: one row,
       never wrapped, the question cut with an ellipsis, borderless thumbs, a quiet Support
       link at the end; after a vote the thanks takes the place of question and thumbs. In a
       narrow row (is-narrow, see fit()) a short question and the support icon show; screen
       readers keep the whole question and the word -->
  <div
    v-if="!embedded && (feedback.enabled || feedback.supportUrl)"
    ref="row"
    class="fwcmp-feedback"
    :class="{ 'is-voted': vote !== '' }"
  >
    <template v-if="feedback.enabled">
      <span
        class="fwcmp-feedback__question"
        ref="question"
        :title="question"
      >{{ question }}</span>
      <span
        v-if="shortQuestion"
        class="fwcmp-feedback__short"
        :title="question"
        aria-hidden="true"
      >{{ shortQuestion }}</span>
      <button
        v-for="choice in choices"
        :key="choice"
        type="button"
        class="fwcmp-feedback__thumb"
        :title="label(choice)"
        :aria-label="label(choice)"
        :aria-pressed="vote === choice ? 'true' : 'false'"
        :disabled="vote !== ''"
        @click="send(choice, $event)"
      >
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          aria-hidden="true"
          :class="`fwcmp-feedback__icon--${choice}`"
        >
          <path
            :d="thumbPath"
          />
        </svg>
      </button>
      <span
        ref="thanks"
        class="fwcmp-feedback__thanks"
        role="status"
        :title="thanks || undefined"
      >{{ thanks }}</span>
    </template>
    <a
      v-if="feedback.supportUrl"
      ref="support"
      class="fwcmp-feedback__support"
      :href="feedback.supportUrl"
      target="_blank"
      rel="noopener noreferrer"
      :title="tr('SupportTitle')"
    ><svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      aria-hidden="true"
      focusable="false"
    ><circle cx="12" cy="12" r="9" /><path :d="helpPath" /></svg><span
      class="fwcmp-feedback__word"
    >{{ tr('Support') }}</span></a>
  </div>
</template>

<script lang="ts">
import { defineComponent, markRaw, PropType } from 'vue';
import { AjaxHelper, MatomoUrl, translate } from 'CoreHome';

const PLUGIN = 'FeinwerkCampaignManager';

/** a thumb outline (24 x 24); the down thumb is the same, rotated */
const THUMB_PATH = 'M3 10h4v10H3zM7 10l4-7c1.3 0 2.2 1.1 2 2.4L12.4 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7';

/** a question with less room than this and cut is only a scrap: the short one shows instead */
const ROOM = 160;

type Vote = 'up' | 'down';

/** delivered by the widget (Widgets/*::feedback()): switch, support URL, plugin version */
export interface FeedbackSettings {
  enabled: boolean;
  supportUrl: string;
  version: string;
}

/** localStorage: this browser's vote per question and plugin version (a convenience only) */
function storageKey(topic: string): string {
  return `${PLUGIN}.feedback.${topic}`;
}

function storedVote(topic: string, version: string): '' | Vote {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey(topic)) || '{}');
    return stored.version === version && (stored.vote === 'up' || stored.vote === 'down') ? stored.vote : '';
  } catch (e) {
    return '';
  }
}

export default defineComponent({
  props: {
    idSite: { type: Number, required: true },
    /** the store "topic": one of the plugin's PluginFeedback::TOPICS */
    topic: { type: String, required: true },
    /** the question, already translated */
    question: { type: String, required: true },
    /** asks the same in 12 to 14 characters; only for a row that can stand in a narrow widget */
    shortQuestion: { type: String, default: '' },
    feedback: {
      type: Object as PropType<FeedbackSettings>,
      default: () => ({ enabled: false, supportUrl: '', version: '' }),
    },
  },
  data() {
    return {
      vote: storedVote(this.topic, this.feedback.version) as '' | Vote,
      resized: null as ResizeObserver | null,
    };
  },
  computed: {
    /**
     * a widget on an embedded dashboard: the server leaves the row out of a single embedded widget,
     * but a dashboard's widgets are loaded by a request that does not tell; no row in embeds
     */
    embedded(): boolean {
      return MatomoUrl.urlParsed.value.module === 'Widgetize';
    },
    choices(): Vote[] {
      return ['up', 'down'];
    },
    thumbPath(): string {
      return THUMB_PATH;
    },
    helpPath(): string {
      return 'M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01';
    },
    thanks(): string {
      if (this.vote === '') {
        return '';
      }
      return this.vote === 'up' ? this.tr('FeedbackThanks') : this.tr('FeedbackThanksDown');
    },
  },
  watch: {
    vote: { handler: 'fit', flush: 'post' },
  },
  mounted() {
    this.fit();
    const row = this.$refs.row as HTMLElement | undefined;
    if (row && typeof window.ResizeObserver === 'function') {
      // a hidden row has no width: it is measured when it appears
      this.resized = markRaw(new window.ResizeObserver(() => this.fit()));
      this.resized.observe(row);
    }
  },
  beforeUnmount() {
    if (this.resized) {
      this.resized.disconnect();
    }
  },
  methods: {
    /**
     * is-narrow on a row that leaves the question only a scrap, or cuts the thanks: that has no
     * short form, and after a thumb down its end points to the support. Measured without the class.
     */
    fit() {
      const row = this.$refs.row as HTMLElement | undefined;
      if (!row) {
        return;
      }
      row.classList.remove('is-narrow');
      const text = (this.vote ? this.$refs.thanks : this.$refs.question) as HTMLElement | undefined;
      const scrap = !!text && (this.vote !== '' || (!!this.shortQuestion && text.clientWidth < ROOM));
      if (text && scrap && text.scrollWidth > text.clientWidth + 1) {
        row.classList.add('is-narrow');
      }
    },
    tr(key: string): string {
      return translate(`${PLUGIN}_${key}`);
    },
    label(choice: Vote): string {
      return choice === 'up' ? this.tr('FeedbackYes') : this.tr('FeedbackNo');
    },
    send(vote: Vote, event: MouseEvent) {
      this.vote = vote;
      // the thumb goes: whoever voted by keyboard (no mouse click counted) or with a screen reader
      // (no pointer named) goes on at the support link, not at the top of the page
      const support = this.$refs.support as HTMLElement | undefined;
      if (support && (event.detail === 0 || (event as PointerEvent).pointerType === '')) {
        support.focus({ preventScroll: true });
      }
      try {
        const stored = { version: this.feedback.version, vote };
        window.localStorage.setItem(storageKey(this.topic), JSON.stringify(stored));
      } catch (e) {
        // private mode or blocked storage: the thanks is shown anyway
      }
      // Best effort: the vote is a hint for Feinwerk, a failed request needs no error message.
      AjaxHelper.post(
        { method: `${PLUGIN}.sendFeedback`, idSite: this.idSite },
        { topic: this.topic, vote },
        { createErrorNotification: false },
      ).catch(() => undefined);
    },
  },
});
</script>
