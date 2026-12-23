/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import {
  addCampaignSpellings,
  QualityIssues,
  removeCampaignSpelling,
} from './api';
import plainText from './plainText';
import { within } from './platformLink';
import { reportRow, sameSpelling } from './spellings';

type Variant = QualityIssues['variants'][number];
type Together = QualityIssues['together'];

/** spellings counted together or separately, on the data quality page and on a campaign's card */
export interface SpellingChange {
  campaign: string;
  spellings: string[];
  /** count them together, or separately */
  together: boolean;
  /** separately: campaigns whose spellings came along with them, to give these back */
  brought: { campaign: string; spellings: string[] }[];
}

/** what can count with the suggested spelling: an archived campaign stays one of its own */
export function furtherOf(group: Variant): Variant['values'] {
  return group.values.filter((v) => !v.archived && v.value !== group.suggested);
}

/** the change that counts a finding together under its suggested spelling */
export function countingTogether(group: Variant): SpellingChange {
  return {
    campaign: group.suggested,
    spellings: furtherOf(group).map((v) => v.value),
    together: true,
    brought: [],
  };
}

/**
 * The way back from a change. An added value brings the spellings that already count with it: they
 * go back to it.
 *
 * @param before what counted together before the change
 */
export function wayBack(change: SpellingChange, before: Together): SpellingChange {
  const brought = change.together
    ? before.filter((g) => change.spellings.includes(g.campaign))
      .map((g) => ({ campaign: g.campaign, spellings: g.values.slice(1).map((v) => v.value) }))
    : [];
  return { ...change, together: !change.together, brought };
}

/** the rows of Matomo's reports that count with a campaign, its own included */
function countedWith(campaign: string, now: Together): string[] {
  const group = now.find((g) => sameSpelling(g.campaign, campaign));
  return (group ? group.values : []).map((v) => reportRow(v.value));
}

/** it is so already: the answer to a call can get lost after the change was saved */
export function isDone(change: SpellingChange, now: Together): boolean {
  const allWith = (campaign: string, spellings: string[]) => {
    const counted = countedWith(campaign, now);
    return spellings.every((v) => counted.includes(reportRow(v)));
  };
  if (change.together) {
    return allWith(change.campaign, change.spellings);
  }
  const left = countedWith(change.campaign, now);
  return !change.spellings.some((v) => left.includes(reportRow(v)))
    && change.brought.every((b) => allWith(b.campaign, b.spellings));
}

/**
 * Makes the change, one call after the other.
 *
 * @param now what counts together, read after the last change; null when nobody knows. A way back
 *            that stopped half way goes on with what still counts together.
 */
export function writeChange(
  idSite: number,
  change: SpellingChange,
  now: Together | null,
): Promise<unknown> {
  const calls: (() => Promise<unknown>)[] = [];
  if (change.together) {
    calls.push(() => addCampaignSpellings(idSite, change.campaign, change.spellings));
  } else {
    const left = countedWith(change.campaign, now || []);
    change.brought.reduce((all, b) => all.concat(b.spellings), [...change.spellings])
      .filter((v) => !now || left.includes(reportRow(v)))
      .forEach((v) => {
        calls.push(() => removeCampaignSpelling(idSite, change.campaign, v));
      });
    change.brought.forEach((b) => {
      calls.push(() => addCampaignSpellings(idSite, b.campaign, b.spellings));
    });
  }
  return calls.reduce<Promise<unknown>>(
    (before, call) => before.then(() => within(call())),
    Promise.resolve(),
  );
}

/** what the page says about a call that failed; '' where only its own words help */
export function saidBy(e: Error): string {
  const said = e && e.message ? plainText(e.message) : '';
  return said.startsWith('no_answer') ? '' : said;
}
