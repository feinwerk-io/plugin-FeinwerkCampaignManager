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

/** why there is no progress yet: the start is to come, or missing; '' for long ended campaigns */
export function goalSetNote(row: CampaignRow, f: GoalFormat): string {
  if (!row.startDate) {
    return f.tr('GoalNeedsStart');
  }
  return row.phase === 'preparing' ? f.tr('GoalCountsFrom', f.day(row.startDate)) : '';
}

/** both in one line: "Goal: 500 visits. Progress counts from 12/28." */
export function goalSetLine(row: CampaignRow, f: GoalFormat): string {
  const text = goalSetText(row, f);
  const note = text ? goalSetNote(row, f) : '';
  return note ? `${text}. ${note}` : text;
}
