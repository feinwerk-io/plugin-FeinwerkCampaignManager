/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { CampaignGoal, CampaignRow } from './api';

/** how texts and numbers are written, from the component that shows them */
export interface GoalFormat {
  tr(key: string, ...args: string[]): string;
  number(value: number): string;
  money(value: number): string;
  day(iso: string): string;
}

/** whole per cent; a goal just missed never reads 100 % */
export function goalPercent(goal: CampaignGoal | null): number {
  if (!goal || goal.progress === null) {
    return 0;
  }
  const percent = Math.round(goal.progress * 100);
  return goal.value < goal.target ? Math.min(99, percent) : percent;
}

/** the translation key of the verdict, by the numbers and not by the rounded per cent */
export function goalVerdict(goal: CampaignGoal, over: boolean): string {
  if (goal.progress !== null && goal.value >= goal.target) {
    return goalPercent(goal) > 100 ? 'Result_exceeded' : 'Result_reached';
  }
  return over ? 'Result_missed' : 'Result_interim';
}

/** the saved goal of a campaign that has no progress yet ("Goal: 500 visits"), '' without one */
export function goalSetText(row: CampaignRow, f: GoalFormat): string {
  const goal = row.savedGoal;
  if (row.goal || !goal || goal.target === null) {
    return '';
  }
  return f.tr(
    `GoalSet_${goal.metric}`,
    goal.metric === 'revenue' ? f.money(goal.target) : f.number(goal.target),
  );
}

/**
 * Without progress a campaign's end lies at least 92 days back or is still to come, so any number
 * of days in between tells the two apart, whatever the time zone.
 */
function endedLongAgo(row: CampaignRow): boolean {
  return !!row.endDate
    && Date.now() - Date.parse(`${row.endDate}T00:00:00Z`) > 60 * 86400000;
}

/**
 * Why there is no progress, by the dates and not by the phase (a campaign can be archived or live
 * before its first day): the start is missing or to come, or the campaign ended too long ago.
 *
 * @param longAgo the text for the last case: the overview reads 92 days, a campaign's page its own
 */
export function goalSetNote(row: CampaignRow, f: GoalFormat, longAgo = 'GoalTooLongAgo'): string {
  if (!row.startDate) {
    return f.tr('GoalNeedsStart');
  }
  if (endedLongAgo(row)) {
    return f.tr(longAgo);
  }
  return row.phase === 'archived' ? '' : f.tr('GoalCountsFrom', f.day(row.startDate));
}

/** both in one line: "Goal: 500 visits. Progress counts from 12/28." */
export function goalSetLine(row: CampaignRow, f: GoalFormat, longAgo?: string): string {
  const text = goalSetText(row, f);
  const note = text ? goalSetNote(row, f, longAgo) : '';
  return note ? `${text}. ${note}` : text;
}
