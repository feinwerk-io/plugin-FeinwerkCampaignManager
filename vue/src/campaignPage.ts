/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { reactive, ref } from 'vue';
import { MatomoUrl } from 'CoreHome';

export const CATEGORY = 'FeinwerkCampaignManager_Campaigns';
/** the one Campaigns page: the cards or the table, and with campaignPage one campaign's page */
export const OVERVIEW = 'FeinwerkCampaignManager_Overview';
/** the view of the campaign list in the hash; cards when it is missing */
export const VIEW_PARAM = 'campaignsView';
/** the last view chosen in this browser, for a visit without the hash parameter */
export const VIEW_STORAGE_KEY = 'fwcmp-campaigns-view';

export type CampaignsView = 'cards' | 'table';

/** a campaign's page, or the list again with '' (the chosen view stays in the hash) */
export function campaignPageUrl(campaign: string): string {
  return `#?${MatomoUrl.stringify({
    ...MatomoUrl.hashParsed.value,
    category: CATEGORY,
    subcategory: OVERVIEW,
    campaignPage: campaign || null,
    campaignTab: null,
  })}`;
}

function storedView(): CampaignsView {
  try {
    return window.localStorage.getItem(VIEW_STORAGE_KEY) === 'table' ? 'table' : 'cards';
  } catch (e) {
    // storage blocked: the default
    return 'cards';
  }
}

/**
 * The view this browser chose last, as reactive state: a choice must show at once even where the
 * hash text stays the same (cards remove the parameter a hash without it never had).
 */
const chosenView = ref<CampaignsView>(storedView());

/** the view of the hash, else the one this browser chose last, else cards */
export function currentView(): CampaignsView {
  const hashed = `${MatomoUrl.hashParsed.value[VIEW_PARAM] || ''}`;
  if (hashed === 'table' || hashed === 'cards') {
    return hashed;
  }
  return chosenView.value;
}

/** remembers the view in this browser and puts it into the hash */
export function chooseView(view: CampaignsView): void {
  chosenView.value = view;
  try {
    window.localStorage.setItem(VIEW_STORAGE_KEY, view);
  } catch (e) {
    // storage blocked: the state and the hash still carry it
  }
  MatomoUrl.updateHash({
    ...MatomoUrl.hashParsed.value,
    [VIEW_PARAM]: view === 'table' ? 'table' : null,
  });
}

/** the table's sort, kept while a campaign's page is open ('' keeps the API's order) */
export const tableSort = reactive({ key: '', desc: false });
