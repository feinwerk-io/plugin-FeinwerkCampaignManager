<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  "Your link" of the connected link builder (FeinwerkCampaignManager.previewPlatformLink and
  addPlatformLink): the platform's preview with "Create in Feinwerk Campaigns", and once the link
  exists, the link itself: short link first, full link, QR code downloads (through this Matomo)
  and the link in the app. The preview carries a placeholder link ID, so it is never copyable.
-->
<template>
  <div v-if="created" class="fwcmp-platformlink__result">
    <div ref="result" class="fwcmp-platformlink__done" tabindex="-1">
      <Alert severity="success">
        {{ store.createdExisted ? tr('PlatformLinkExisted') : tr('PlatformLinkCreated') }}
        <a href="" @click.prevent="$emit('open-list')">{{ tr('ToTheLinks') }}</a>
      </Alert>
    </div>
    <!-- a short link is what people share: it comes first -->
    <div v-if="part && part.shortUrl" class="fwcmp-platformlink__short">
      <span>{{ tr('PlatformLinkShortUrl') }}</span>
      <code class="fwcmp-shortpill">{{ shortPill }}</code>
      <button
        type="button"
        class="btn fwcmp-primary"
        @click="copy(part.shortUrl, 'short')"
      >{{ copied === 'short' ? tr('Copied') : tr('PlatformLinkCopyShort') }}</button>
    </div>
    <pre class="fwcmp-url">{{ created.url }}</pre>
    <div class="fwcmp-actions">
      <button
        type="button"
        :class="part && part.shortUrl ? 'btn btn-outline' : 'btn fwcmp-primary'"
        @click="copy(created.url, 'full')"
      >{{ copied === 'full' ? tr('Copied') : copyFullLabel }}</button>
    </div>
    <div v-if="copyFailed" class="fwcmp-msg fwcmp-msg--warning">{{ tr('CopyFailed') }}</div>
    <p class="fwcmp-sr-only" role="status">{{ copied ? tr('Copied') : '' }}</p>
    <div v-if="part && part.qrUrl" class="fwcmp-platformlink__qr">
      <span>{{ tr('PlatformLinkQrDownload') }}</span>
      <a
        v-for="f in ['svg', 'png', 'pdf', 'eps']"
        :key="f"
        :href="`${part.qrUrl}&format=${f}`"
        download
      >{{ f.toUpperCase() }}</a>
    </div>
    <div v-if="part && part.appUrl" class="fwcmp-hint">
      <a
        :href="part.appUrl"
        target="_blank"
        rel="noopener noreferrer"
      >{{ tr('PlatformOpenLink') }}</a>
    </div>
    <div class="fwcmp-actions">
      <button
        type="button"
        class="btn btn-outline"
        @click="$emit('new-link')"
      >{{ tr('NewLink') }}</button>
    </div>
  </div>
  <div v-else>
    <p class="fwcmp-sr-only" role="status">{{ store.status }}</p>
    <!-- a value was changed after creating: the link that exists stays in sight -->
    <div v-if="store.lastCreated" class="fwcmp-notice fwcmp-platformlink__last">
      <span>{{ tr('PlatformLinkLastCreated') }}</span>
      <code class="fwcmp-shortpill">{{ lastPill }}</code>
      <button
        type="button"
        class="fwcmp-linkbutton"
        @click="copy(lastUrl, 'last')"
      >{{ copied === 'last' ? tr('Copied') : tr('CopyLinkShort') }}</button>
      <a href="" @click.prevent="$emit('open-list')">{{ tr('ToTheLinks') }}</a>
      <span v-if="copyFailed" class="fwcmp-msg fwcmp-msg--warning">{{ tr('CopyFailed') }}</span>
    </div>
    <!-- dimmed while the platform is asked: it shows the values before the change -->
    <pre
      v-if="store.preview"
      class="fwcmp-url"
      :class="{ 'fwcmp-url--pending': store.previewPending }"
      :aria-busy="store.previewPending ? 'true' : 'false'"
    >{{ store.preview }}</pre>
    <div v-else-if="store.previewPending" class="fwcmp-placeholder">
      {{ tr('PlatformLinkPreviewLoading') }}
    </div>
    <div v-if="store.preview" class="fwcmp-hint">{{ tr('PlatformLinkPreviewHint') }}</div>
    <div v-if="store.previewFailed" class="fwcmp-msg fwcmp-msg--warning">
      {{ store.previewFailed }}
      <button
        type="button"
        class="fwcmp-linkbutton fwcmp-retry"
        @click="retryPreview"
      >{{ tr('Retry') }}</button>
    </div>
    <ul v-if="messages.length" class="fwcmp-msgs">
      <li
        v-for="m in messages"
        :key="m.text"
        :class="`fwcmp-msg fwcmp-msg--${m.kind}`"
      >{{ m.text }}</li>
    </ul>
    <!-- the page's one filled button while connected: the builder hides its own Save then -->
    <div v-if="!store.confirming" class="fwcmp-actions">
      <button
        ref="createButton"
        type="button"
        class="btn fwcmp-primary"
        :disabled="!store.canCreate"
        aria-describedby="fwcmp-create-missing"
        @click="ask"
      >{{ tr('PlatformLinkCreate') }}</button>
      <span
        id="fwcmp-create-missing"
        ref="missing"
        class="fwcmp-hint"
        tabindex="-1"
      >{{ store.missing }}</span>
    </div>
    <!-- the link is live and locked at once: ask first; the question
         stays while the link is made, so the focus has its place -->
    <div
      v-else
      class="fwcmp-confirm"
      role="group"
      :aria-label="tr('PlatformLinkCreate')"
      @keydown.esc.stop.prevent="cancel"
    >
      <span>{{ tr(`PlatformLinkConfirm_${store.linkType}`) }}</span>
      <button
        ref="confirmButton"
        type="button"
        class="btn fwcmp-primary"
        :class="{ 'fwcmp-btn--busy': store.creating }"
        :aria-disabled="store.creating ? 'true' : 'false'"
        @click="store.create()"
      >{{ tr(store.creating ? 'PlatformLinkCreating' : 'PlatformLinkConfirmYes') }}</button>
      <button
        v-if="!store.creating"
        type="button"
        class="btn btn-outline"
        @click="cancel"
      >{{ tr('Cancel') }}</button>
    </div>
    <!-- a failed create next to its button -->
    <div
      v-if="store.createError"
      ref="createError"
      class="fwcmp-msg fwcmp-msg--error"
      role="alert"
      tabindex="-1"
    >{{ store.createError }}</div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { Alert, translate } from 'CoreHome';
import { Link } from './api';
import copyText from './clipboard';
import { PlatformLink, PreviewError } from './platformLink';

const PREFIX = 'FeinwerkCampaignManager_';

interface State {
  /** which link was copied last: full, short, last (the one created before) or '' */
  copied: string;
  copyFailed: boolean;
}

export default defineComponent({
  components: { Alert },
  props: {
    store: { type: Object as PropType<PlatformLink>, required: true },
  },
  emits: ['new-link', 'open-list'],
  data(): State {
    return { copied: '', copyFailed: false };
  },
  watch: {
    'store.created': function createdChanged(created: Link | null) {
      this.copied = '';
      this.copyFailed = false;
      if (created && this.focusIsHere()) {
        this.focusFirst('result');
      }
    },
    'store.createError': function createErrorChanged(error: string) {
      if (error && this.focusIsHere()) {
        this.focusFirst('createError');
      }
    },
    /** the question closed under the focus: to Create, or to the reason why it is off */
    'store.confirming': function confirmingChanged(open: boolean) {
      if (!open && !this.store.created && !this.store.createError && this.focusIsHere()) {
        this.focusFirst('createButton', 'missing');
      }
    },
  },
  computed: {
    created(): Link | null {
      return this.store.created;
    },
    /** the created link's part made in Feinwerk Campaigns */
    part(): Link['platform'] | null {
      return this.created ? this.created.platform || null : null;
    },
    /** beside a short link the full link is said to be that */
    copyFullLabel(): string {
      return this.tr(this.part && this.part.shortUrl ? 'CopyLink' : 'CopyLinkShort');
    },
    shortPill(): string {
      return this.part && this.part.shortUrl ? this.part.shortUrl.replace(/^https?:\/\//i, '') : '';
    },
    /** the link created before a value was changed: what people share of it */
    lastUrl(): string {
      const last = this.store.lastCreated;
      if (!last) {
        return '';
      }
      return last.platform && last.platform.shortUrl ? last.platform.shortUrl : last.url;
    },
    lastPill(): string {
      return this.lastUrl.replace(/^https?:\/\//i, '');
    },
    messages(): { kind: string, text: string }[] {
      return this.store.shownErrors.map((e: PreviewError) => ({ kind: 'error', text: e.text }))
        .concat(this.store.previewWarnings.map((text: string) => ({ kind: 'warning', text })));
    },
  },
  methods: {
    tr(key: string, ...args: string[]): string {
      return translate(PREFIX + key, ...args);
    },
    ask() {
      this.store.askCreate(true);
      this.focusFirst('confirmButton');
    },
    cancel() {
      if (!this.store.creating) {
        this.store.askCreate(false);
        this.focusFirst('createButton', 'missing');
      }
    },
    retryPreview() {
      this.store.previewSoon(0);
      this.focusFirst('confirmButton', 'createButton', 'missing');
    },
    /** in "Your link", or nowhere: whoever went elsewhere meanwhile keeps the focus there */
    focusIsHere(): boolean {
      const active = document.activeElement;
      return !active || active === document.body || !!active.closest('.fwcmp-result');
    },
    /** the first of these that is there and can take the focus */
    focusFirst(...names: string[]) {
      this.$nextTick(() => {
        const el = names.map((name) => this.$refs[name] as HTMLButtonElement | undefined)
          .find((e) => !!e && !e.disabled);
        if (el) {
          el.focus();
        }
      });
    },
    copy(text: string, which: string) {
      copyText(text).then(() => {
        this.copied = which;
        this.copyFailed = false;
        window.setTimeout(() => {
          this.copied = '';
        }, 2000);
      }).catch(() => {
        this.copied = '';
        this.copyFailed = true;
      });
    },
  },
});
</script>
