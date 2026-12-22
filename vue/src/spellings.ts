/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { MatomoUrl } from 'CoreHome';
import { CATEGORY } from './campaignPage';

type Translate = (key: string, ...args: string[]) => string;

/** spellings named in one line; more are counted ("and 4 more") */
const NAMED = 3;
/** lines in Matomo's graph: the campaign and its first further spellings */
export const GRAPH_LINES = 10;

/**
 * Matomo's segment for the visits of a campaign, further spellings included: with the campaign
 * referrer type, because a website or search engine could carry the same name. "," is Matomo's
 * OR and binds before ";" (AND); each value is encoded, so its own commas stay part of it.
 */
export function campaignSegment(campaign: string, spellings: string[] = []): string {
  const names = [campaign, ...spellings].map((v) => `referrerName==${encodeURIComponent(v)}`);
  return `referrerType==campaign;${names.join(',')}`;
}

/** "also counts newsletter_november and newsleter-november" ('' without further spellings) */
export function countsAlso(spellings: string[] | undefined, tr: Translate): string {
  const all = spellings || [];
  if (!all.length) {
    return '';
  }
  // a single one left over is named, not counted
  if (all.length > NAMED + 1) {
    const named = all.slice(0, NAMED).join(', ');
    return tr('CountsAlso', tr('ListAndMore', named, `${all.length - NAMED}`));
  }
  return tr('CountsAlso', all.length === 1
    ? all[0]
    : tr('ListAnd', all.slice(0, -1).join(', '), all[all.length - 1]));
}

/** a value as Matomo's reports show it, decoded once more: "summer+sale" is "summer sale" */
export function reported(value: string): string {
  try {
    return decodeURIComponent(value.replace(/\+/g, ' ')).trim();
  } catch (e) {
    return value;
  }
}

/**
 * The label parameter of Matomo's evolution graph: one line per spelling. As in Matomo's own row
 * evolution each label is encoded on its own, so its "," and "&" stay part of it.
 */
export function graphLabel(campaign: string, spellings: string[]): string {
  const lines = [campaign, ...spellings].map(reported);
  return lines.filter((v, i) => lines.indexOf(v) === i).slice(0, GRAPH_LINES)
    .map(encodeURIComponent).join(',');
}

/** Campaigns > Data quality, where spellings are counted together or separately again */
export function qualityUrl(): string {
  return `#?${MatomoUrl.stringify({
    ...MatomoUrl.hashParsed.value,
    category: CATEGORY,
    subcategory: 'FeinwerkCampaignManager_DataQuality',
    campaignPage: null,
    campaignTab: null,
  })}`;
}
