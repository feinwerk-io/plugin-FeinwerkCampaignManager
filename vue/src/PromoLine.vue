<!--
  Matomo - free/libre analytics platform
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Tip line of the Feinwerk promotion kit: one sentence, its link and the hide control, in the
  kit's markup and
  classes. The shared javascripts/promo.js (loaded by Matomo's asset manager) finds it
  through its MutationObserver, applies the 30-day hiding and the one-notice-per-page
  rule and only then shows it (data-fwpromo-ready). The message comes from
  Promo\PromoLine::current() as a widget prop: null for users without admin access, in
  embeds and when promotions are switched off. The line starts with the Feinwerk Plugins
  logo of the kit: inline SVG and text, nothing loaded, colours in
  stylesheets/feinwerklogo.css, only the round mark on a narrow line (promo.css, promo.js).
  A link with a short form holds
  .fwpromo-line__link-full and .fwpromo-line__link-short, its title is the full text (plus the
  note). A tip on a paid plugin starts with its free trial where this Matomo can start one; with
  a link to the store (administrators of a website) it says after the sentence that the super user
  can, so the line never starts with an "it" about nothing. The kit's
  campaigns funnel is left out here: inside Campaign Manager the campaigns tip stays the
  platform line.
-->
<template>
  <div
    v-if="promo"
    class="fwpromo-line"
    :data-fwpromo-id="promo.id"
    data-fwpromo-placement="line"
    :data-fwpromo-days="promo.dismissDays"
    :data-fwpromo-demo="promo.demo ? '1' : undefined"
  >
    <FeinwerkLogo />
    <span
      class="fwpromo-line__text"
      :title="title"
    ><template v-if="trial && forAdmin">{{ `${promo.text} ` }}</template><template
      v-if="trial"
    ><b>{{ trial }}</b><small
      class="fwpromo-line__trial-price"
    >{{ trialPrice }}</small>{{ forAdmin ? '.' : '. ' }}</template><template
      v-if="!(trial && forAdmin)"
    >{{ promo.text }}</template></span>
    <a
      class="fwpromo-line__link"
      :href="promo.url"
      :target="promo.external === false ? undefined : '_blank'"
      :rel="promo.external === false ? undefined : 'noopener'"
      :title="linkTitle || undefined"
    ><template v-if="promo.linkShort"><span
      class="fwpromo-line__link-full"
    >{{ promo.link }}</span><span
      class="fwpromo-line__link-short"
    >{{ promo.linkShort }}</span></template><template v-else>{{ promo.link }}</template></a>
    <button
      type="button"
      class="fwpromo-line__dismiss fwpromo-dismiss"
      :title="dismissLabel"
      :aria-label="dismissLabel"
    ><span aria-hidden="true">&times;</span></button>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import FeinwerkLogo from './FeinwerkLogo.vue';

export interface PromoVariables {
  id: string;
  placement: string;
  title: string;
  text: string;
  link: string;
  /** short form of the link for a line too narrow for the full one (connector; promo.js 6) */
  linkShort?: string;
  url: string;
  dismissDays: number;
  /** demo mode of a test instance: the kit script hides the notice for the browser session only */
  demo?: boolean;
  /** false: a link inside Matomo (the connector in the instance's own Marketplace), same tab */
  external?: boolean;
  /** the connector message for an admin: who can install it (the link's title) */
  note?: string;
  /** the days of the paid plugin's free trial, '' where this Matomo cannot start one */
  trialDays?: string;
  /** its price, shown small beside the trial; '' without a trial */
  price?: string;
}

export default defineComponent({
  components: { FeinwerkLogo },
  props: {
    promo: {
      type: Object as PropType<PromoVariables|null>,
      default: null,
    },
    dismissLabel: { type: String, required: true },
  },
  computed: {
    /** a link to the store: this reader cannot start the trial */
    forAdmin(): boolean {
      return !!this.promo && this.promo.external !== false;
    },
    /** the whole line, in the same order */
    title(): string {
      const text = this.promo ? this.promo.text : '';
      if (!this.trial) {
        return text;
      }
      const trial = `${this.trial}${this.trialPrice}.`;
      return this.forAdmin ? `${text} ${trial}` : `${trial} ${text}`;
    },
    /** the free trial without its full stop: the price follows, then the tip's own sentence */
    trial(): string {
      if (!this.promo || !this.promo.trialDays) {
        return '';
      }
      const key = this.forAdmin ? 'PremiumTrialAdmin' : 'PremiumTrial';
      return translate(`FeinwerkCampaignManager_${key}`, this.promo.trialDays).replace(/\.+$/, '');
    },
    trialPrice(): string {
      return this.promo && this.promo.price ? ` (${this.promo.price})` : '';
    },
    /** the admin note; with a short form the full link text first (kit _promo.twig, v6) */
    linkTitle(): string {
      if (!this.promo) {
        return '';
      }
      const note = this.promo.note || '';
      if (!this.promo.linkShort) {
        return note;
      }
      return note ? `${this.promo.link}. ${note}` : this.promo.link;
    },
  },
});
</script>
