/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { MatomoUrl } from 'CoreHome';
import { CATEGORY, VALUE_PARAM } from './campaignPage';
import plainText from './plainText';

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

/** "a, b and c", or "a, b, c and 4 more" */
export function nameList(all: string[], tr: Translate): string {
  // a single one left over is named, not counted
  if (all.length > NAMED + 1) {
    return tr('ListAndMore', all.slice(0, NAMED).join(', '), `${all.length - NAMED}`);
  }
  return all.length < 2
    ? all.join('')
    : tr('ListAnd', all.slice(0, -1).join(', '), all[all.length - 1]);
}

/** "also counts newsletter_november and newsleter-november" ('' without further spellings) */
export function countsAlso(spellings: string[] | undefined, tr: Translate): string {
  return spellings && spellings.length ? tr('CountsAlso', nameList(spellings, tr)) : '';
}

/**
 * A value as Matomo's reports show it, decoded once more: "summer+sale" is "summer sale". A "%"
 * that encodes nothing stays, as in "50% sale".
 */
export function reported(value: string): string {
  return value.replace(/\+/g, ' ').replace(/(%[0-9a-f]{2})+/gi, (encoded) => {
    try {
      return decodeURIComponent(encoded);
    } catch (e) {
      return encoded;
    }
  }).trim();
}

/** the row of Matomo's reports a value is in: no difference in case, entities or double spaces */
export function reportRow(value: string): string {
  const text = value.includes('&') ? plainText(value) : value;
  return reported(text).replace(/\s+/g, ' ').toLowerCase();
}

/** two values Matomo's reports show in one row */
export function sameSpelling(a: string, b: string): boolean {
  return reportRow(a) === reportRow(b);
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

/**
 * Campaigns > Data quality, where spellings are counted together or separately again.
 *
 * @param spelling the page opens at the card with it. For a campaign with further spellings one of
 *                 these: its own value can also stand on a card that is still open.
 */
export function qualityUrl(spelling = ''): string {
  return `#?${MatomoUrl.stringify({
    ...MatomoUrl.hashParsed.value,
    category: CATEGORY,
    subcategory: 'FeinwerkCampaignManager_DataQuality',
    campaignPage: null,
    campaignTab: null,
    [VALUE_PARAM]: spelling || null,
  })}`;
}
