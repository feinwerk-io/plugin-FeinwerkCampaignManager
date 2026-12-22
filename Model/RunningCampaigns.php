<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Model;

use Piwik\Date;
use Piwik\NumberFormatter;
use Piwik\Piwik;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Overview;
use Piwik\Site;

/**
 * What the dashboard widget "Running campaigns" shows: the first running campaigns of the overview as formatted texts.
 * They are plain text, the template escapes them (a campaign name can come from any address a visitor opened).
 */
class RunningCampaigns
{
    public const MAX = 10;
    /** of these, places kept for campaigns with a warning: they have no visits, so the others would push them out */
    public const WARNED = 3;
    /** further spellings named in one line, as on the pages; more are counted */
    private const NAMED = 3;
    private const PREFIX = 'FeinwerkCampaignManager_';

    public function __construct(private CampaignService $campaigns)
    {
    }

    /**
     * @return array{running: int, rows: list<array{campaign: string, name: string, nameTitle: string, visits: string,
     *         goalPercent: ?int, goal: string, spellings: string, spellingsTitle: string,
     *         warnings: list<array{short: string, text: string}>}>}
     *         running: how many run in all; nameTitle, spellingsTitle: for the tooltip, '' where it must have none; goal: the progress as a sentence, or the saved goal while it does not count
     *         yet, '' without one
     */
    public function forWidget(int $idSite, string $period, string $date, string $segment): array
    {
        $running = $this->campaigns->running($idSite, $period, $date, $segment);
        $rows = [];
        foreach (self::shown($running) as $row) {
            $name = ($row['name'] ?? '') !== '' ? $row['name'] : $row['campaign'];
            $spellings = self::countsAlso($row['spellings']);
            $rows[] = [
                'campaign' => $row['campaign'],
                'name' => $name,
                'nameTitle' => self::tooltip($name),
                'visits' => NumberFormatter::getInstance()->formatNumber($row['period']['visits']),
                'goalPercent' => $row['goal'] === null ? null : Overview::goalPercent($row['goal']),
                'goal' => self::goal($idSite, $row),
                'spellings' => $spellings,
                'spellingsTitle' => self::tooltip($spellings),
                'warnings' => array_map(static fn(string $w): array => [
                    'short' => self::tr('ShortWarning_' . $w), 'text' => self::tr('Warning_' . $w),
                ], $row['warnings']),
            ];
        }
        return ['running' => count($running), 'rows' => $rows];
    }

    /**
     * The campaigns the widget has room for, in the order given; with more than that the last places go to campaigns
     * with a warning. Pure.
     *
     * @param list<array> $running rows with visits and warnings, most visits first
     * @return list<array>
     */
    public static function shown(array $running): array
    {
        if (count($running) <= self::MAX) {
            return $running;
        }
        $warned = array_filter($running, static fn(array $row): bool => $row['warnings'] !== []);
        $shown = array_slice($warned, 0, self::WARNED, true);
        foreach ($running as $i => $row) {
            if (count($shown) >= self::MAX) {
                break;
            }
            $shown[$i] = $row;
        }
        ksort($shown);
        return array_values($shown);
    }

    /**
     * The text for a title attribute, '' for one with markup: Matomo's dashboard makes a tooltip of the title and, in
     * older versions, reads the text as HTML once more. The cell itself shows the text as it is.
     */
    private static function tooltip(string $text): string
    {
        return preg_match('/<|&[#a-z]/i', $text) === 1 ? '' : $text;
    }

    private static function goal(int $idSite, array $row): string
    {
        $goal = $row['goal'];
        if ($goal !== null) {
            return self::tr('GoalProgress_' . $goal['metric'], [
                self::amount($idSite, $goal['metric'], $goal['value']),
                self::amount($idSite, $goal['metric'], $goal['target']),
                (string) Overview::goalPercent($goal),
                Date::factory($goal['from'])->getLocalized(Date::DATE_FORMAT_SHORT),
            ]);
        }
        $saved = $row['savedGoal'];
        return $saved === null || $saved['target'] === null
            ? ''
            : self::tr('GoalSet_' . $saved['metric'], [self::amount($idSite, $saved['metric'], $saved['target'])]);
    }

    /** money as Matomo shows it: no decimals for whole amounts */
    private static function amount(int $idSite, string $metric, float $value): string
    {
        $formatter = NumberFormatter::getInstance();
        return $metric === 'revenue'
            ? $formatter->formatCurrency($value, Site::getCurrencySymbolFor($idSite), round($value, 2) === round($value) ? 0 : 2)
            : $formatter->formatNumber($value);
    }

    /** @param list<string> $spellings */
    private static function countsAlso(array $spellings): string
    {
        $count = count($spellings);
        if ($count === 0) {
            return '';
        }
        // a single one left over is named, not counted
        if ($count > self::NAMED + 1) {
            return self::tr('CountsAlso', [self::tr('ListAndMore', [implode(', ', array_slice($spellings, 0, self::NAMED)), (string) ($count - self::NAMED)])]);
        }
        $last = array_pop($spellings);
        return self::tr('CountsAlso', [$spellings === [] ? $last : self::tr('ListAnd', [implode(', ', $spellings), $last])]);
    }

    /** @param list<string> $args */
    private static function tr(string $key, array $args = []): string
    {
        return Piwik::translate(self::PREFIX . $key, $args);
    }
}
