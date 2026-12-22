<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Campaign;

/**
 * The campaign overview: every campaign with details, of the connected workspace's website, with active saved links, or
 * with visits in the selected period (those only up to REPORT_ONLY_MAX), with its phase, numbers, goal progress and
 * warnings. Pure: the caller reads the details, the workspace campaigns, the links and Matomo's archived reports and
 * passes "today" in.
 */
final class Overview
{
    public const RECENT_DAYS = 30;
    /** the day window for activity and goal progress reaches back at most this many days */
    public const MAX_DAYS = 92;
    /** report-only campaign values (no details, no saved link) listed at most */
    public const REPORT_ONLY_MAX = 20;
    /** a running campaign without a visit this many days after its start gets the warning */
    public const QUIET_DAYS = 2;
    public const STATUSES = ['active', 'archived', 'all'];

    /**
     * The phase of a workspace campaign, by its status in Feinwerk Campaigns, which wins over its period: the
     * real status, not one derived from the dates.
     */
    private const WORKSPACE_PHASES = [
        'draft' => Phase::PREPARING, 'preparing' => Phase::PREPARING, 'ready' => Phase::PREPARING,
        'live' => Phase::RUNNING, 'paused' => Phase::RUNNING, 'ended' => Phase::ENDED, 'archived' => Phase::ARCHIVED,
    ];

    /**
     * The days to read from Matomo: the last RECENT_DAYS, widened to the earliest start of a campaign shown that still
     * needs its earlier days (running, for its warning and goal; ended with a goal and an end inside the readable days,
     * for its goal), but never more than MAX_DAYS back. Archived campaigns count only where they are shown (status
     * archived or all), so the active overview does not pay for them. The workspace's dates stand in where the details
     * have none, as in build().
     *
     * @param array<string, array> $details key => details
     * @param array<string, array> $workspace key => workspace campaign, see build()
     * @param string $status active, archived or all: the campaigns the page shows
     * @return array{0: string, 1: string} from, to (YYYY-MM-DD)
     */
    public static function window(array $details, string $today, array $workspace = [], string $status = 'active'): array
    {
        $from = self::addDays($today, -(self::RECENT_DAYS - 1));
        $cap = self::addDays($today, -(self::MAX_DAYS - 1));
        foreach (array_keys($details + $workspace) as $key) {
            $d = self::withWorkspace($details[$key] ?? null, $workspace[$key] ?? null);
            $start = $d['startDate'] ?? null;
            $archived = !empty($d['archived']);
            $shown = $status === 'all' || ($status === 'archived') === $archived;
            if (!$shown || $start === null || $start > $today || $start >= $from) {
                continue;
            }
            $end = $d['endDate'] ?? null;
            $running = $end === null || $end >= $today;
            $hasGoal = ($d['goalMetric'] ?? 'none') !== 'none' && ($d['goalTarget'] ?? null) !== null;
            if ($running || ($hasGoal && $end >= $cap)) {
                $from = $start;
            }
        }
        return [max($from, $cap), $today];
    }

    /**
     * @param array<string, array> $details key => ['name', 'startDate', 'endDate', 'goalMetric', 'goalTarget', 'idGoal', 'notes', 'archived']
     * @param array<string, int> $links key => active saved links
     * @param array<string, array> $period key => numbers of the selected period (Numbers::all())
     * @param array<string, array<string, array>> $daily YYYY-MM-DD => key => numbers, for the days of window()
     * @param string $status active, archived or all
     * @param array<string, array{draft: int, live: int, ended: int, plannedOn: ?string, inUse: bool}> $linkStates key => active saved
     *        links per status, and the day of the newest planned one (Phase::isPlannedLink)
     * @param array<string, array{id: string, name: string, status: string, startsOn: ?string, endsOn: ?string, appUrl: ?string}> $workspace
     *        key => the campaign of the connected workspace's website with that campaign value;
     *        its name and dates stand in where the details have none, its status gives the phase (over the dates)
     * @param (callable(list<string>): array<string, string>)|null $lastVisits report keys => their last day with a visit
     *        within the readable days; asked at most once, only for campaigns whose phase it decides
     * @return list<array> see API::getCampaigns
     */
    public static function build(array $details, array $links, array $period, array $daily, string $today, string $status, array $linkStates = [], array $workspace = [], ?callable $lastVisits = null): array
    {
        [$from] = self::window($details, $today, $workspace, $status);
        $recentFrom = self::addDays($today, -(self::RECENT_DAYS - 1));

        $keys = [];
        foreach ($details as $key => $d) {
            $keys[(string) $key] = 'details';
        }
        foreach ($workspace as $key => $w) {
            if (!isset($keys[(string) $key])) {
                $keys[(string) $key] = 'workspace';
            }
        }
        foreach ($links as $key => $count) {
            if ($count > 0 && !isset($keys[(string) $key])) {
                $keys[(string) $key] = 'links';
            }
        }
        // a saved value is found in the reports under the label Matomo shows ("summer+sale" as "summer sale")
        $reportKeyOf = [];
        foreach (array_keys($keys) as $key) {
            $reported = self::reportKey((string) $key);
            if ($reported !== (string) $key && !isset($keys[$reported])) {
                $reportKeyOf[(string) $key] = $reported;
            }
        }
        $aliased = array_flip($reportKeyOf);
        $reportOnly = [];
        foreach ($period as $key => $numbers) {
            if (!isset($keys[(string) $key]) && !isset($aliased[(string) $key]) && $numbers['visits'] > 0) {
                $reportOnly[(string) $key] = $numbers['visits'];
            }
        }
        arsort($reportOnly);
        foreach (array_slice($reportOnly, 0, self::REPORT_ONLY_MAX, true) as $key => $visits) {
            $keys[(string) $key] = 'report';
        }

        // the phase never depends on the period or the segment: earlier visits are always looked up in the same days
        $recent = [];
        $undecided = [];
        foreach (array_keys($keys) as $key) {
            $key = (string) $key;
            $rk = $reportKeyOf[$key] ?? $key;
            $recent[$key] = self::sum($daily, $rk, $recentFrom, $today, 'visits', null);
            // archived campaigns have their phase without it, and the archived view shows no others
            if ($status !== 'archived' && !isset(self::WORKSPACE_PHASES[$workspace[$key]['status'] ?? ''])
                && Phase::dependsOnLastVisit(self::withWorkspace($details[$key] ?? null, $workspace[$key] ?? null), $today, $recent[$key], $linkStates[$key] ?? [])
            ) {
                $undecided[] = $rk;
            }
        }
        $lastVisit = $undecided !== [] && $lastVisits !== null ? $lastVisits($undecided) : [];

        $rows = [];
        foreach ($keys as $key => $source) {
            $key = (string) $key;
            $local = $details[$key] ?? null;
            $w = $workspace[$key] ?? null;
            $d = self::withWorkspace($local, $w);
            $archived = $d !== null && !empty($d['archived']);
            if (($status === 'active' && $archived) || ($status === 'archived' && !$archived)) {
                continue;
            }
            $rk = $reportKeyOf[$key] ?? $key;
            $recentVisits = $recent[$key];
            $p = $period[$rk] ?? ['visits' => 0, 'conversions' => 0, 'revenue' => 0.0];
            // a workspace campaign stands where its status in the workspace puts it; archived details here still win
            $phase = $w !== null && isset(self::WORKSPACE_PHASES[$w['status']]) && !$archived
                ? self::WORKSPACE_PHASES[$w['status']]
                : Phase::of($d, $today, $recentVisits, $linkStates[$key] ?? [], $lastVisit[$rk] ?? null);

            $warnings = [];
            $start = $d['startDate'] ?? null;
            if ($phase === Phase::RUNNING && $start !== null && $start <= self::addDays($today, -self::QUIET_DAYS)
                && self::sum($daily, $rk, max($start, $from), $today, 'visits', null) === 0
            ) {
                $warnings[] = 'no_visits_since_start';
            }

            $rows[] = [
                'campaign' => $key,
                'name' => $d['name'] ?? null,
                'phase' => $phase,
                'source' => $source,
                'hasDetails' => $local !== null,
                'activeLinks' => (int) ($links[$key] ?? 0),
                'linkStates' => array_diff_key($linkStates[$key] ?? ['draft' => 0, 'live' => 0, 'ended' => 0], ['plannedOn' => true, 'inUse' => true]),
                'startDate' => $start,
                'endDate' => $d['endDate'] ?? null,
                'notes' => $d['notes'] ?? null,
                'period' => ['visits' => (int) $p['visits'], 'conversions' => (int) $p['conversions'], 'revenue' => round((float) $p['revenue'], 2)],
                'recentVisits' => $recentVisits,
                'goal' => $local !== null ? self::goal($d, $daily, $rk, $from, $today) : null,
                'savedGoal' => $local !== null ? self::savedGoal($local) : null,
                'warnings' => $warnings,
                'platform' => $w === null ? null : ['id' => $w['id'], 'name' => $w['name'], 'status' => $w['status'], 'appUrl' => $w['appUrl']],
            ];
        }

        usort($rows, static function (array $a, array $b): int {
            // within a phase the planned campaigns (details or saved links) come before values only Matomo counted
            return [array_search($a['phase'], Phase::ORDER, true), $a['source'] === 'report' ? 1 : 0, -$a['period']['visits'], -$a['recentVisits'], $a['campaign']]
                <=> [array_search($b['phase'], Phase::ORDER, true), $b['source'] === 'report' ? 1 : 0, -$b['period']['visits'], -$b['recentVisits'], $b['campaign']];
        });
        return $rows;
    }

    /**
     * The details a row works with: the local ones, their missing name and dates taken from the workspace campaign; a
     * workspace campaign without local details stands alone (never archived: the platform lists no archived ones).
     */
    private static function withWorkspace(?array $local, ?array $w): ?array
    {
        if ($w === null) {
            return $local;
        }
        if ($local === null) {
            return ['name' => $w['name'] !== '' ? $w['name'] : null, 'startDate' => $w['startsOn'], 'endDate' => $w['endsOn'], 'archived' => false];
        }
        $local['name'] = ($local['name'] ?? null) ?: ($w['name'] !== '' ? $w['name'] : null);
        $local['startDate'] = $local['startDate'] ?? $w['startsOn'];
        $local['endDate'] = $local['endDate'] ?? $w['endsOn'];
        return $local;
    }

    /** the goal as saved in the details, whether or not it counts yet */
    private static function savedGoal(array $local): ?array
    {
        $metric = $local['goalMetric'] ?? 'none';
        if ($metric === 'none') {
            return null;
        }
        return [
            'metric' => $metric,
            'target' => isset($local['goalTarget']) ? (float) $local['goalTarget'] : null,
            'idGoal' => isset($local['idGoal']) ? (int) $local['idGoal'] : null,
        ];
    }

    /**
     * goal progress from the start (or the window's first day) to the end or today; null without a goal or start, and
     * when the campaign ended before the first readable day (no number could stand for its result)
     */
    public static function goal(array $d, array $daily, string $key, string $from, string $today): ?array
    {
        $metric = $d['goalMetric'] ?? 'none';
        $target = $d['goalTarget'] ?? null;
        $start = $d['startDate'] ?? null;
        if ($metric === 'none' || $target === null || $start === null || $start > $today) {
            return null;
        }
        $end = $d['endDate'] ?? null;
        $to = $end !== null && $end < $today ? $end : $today;
        $countFrom = max($start, $from);
        if ($countFrom > $to) {
            return null;
        }
        $idGoal = isset($d['idGoal']) ? (int) $d['idGoal'] : null;
        $value = round((float) self::sum($daily, $key, $countFrom, $to, $metric, $idGoal), 2);
        return [
            'metric' => $metric,
            'target' => (float) $target,
            'idGoal' => $idGoal,
            'value' => $value,
            'progress' => $target > 0 ? round($value / (float) $target, 4) : null,
            'from' => $countFrom,
            'to' => $to,
            'complete' => $countFrom === $start,
        ];
    }

    /**
     * Goal progress in whole per cent; a goal just missed never reads 100 % (as goalPercent() in the pages).
     *
     * @param array{value: float, target: float, progress: ?float} $goal from goal()
     */
    public static function goalPercent(array $goal): int
    {
        $percent = (int) round((float) ($goal['progress'] ?? 0) * 100);
        return $goal['value'] < $goal['target'] ? min(99, $percent) : $percent;
    }

    /**
     * @param string $metric visits, conversions or revenue
     * @return int|float
     */
    private static function sum(array $daily, string $key, string $from, string $to, string $metric, ?int $idGoal)
    {
        $sum = $metric === 'revenue' ? 0.0 : 0;
        foreach ($daily as $day => $numbers) {
            if ($day < $from || $day > $to || !isset($numbers[$key])) {
                continue;
            }
            $n = $numbers[$key];
            if ($idGoal !== null && $metric !== 'visits') {
                $sum += $metric === 'revenue' ? (float) ($n['goals'][$idGoal]['revenue'] ?? 0) : (int) ($n['goals'][$idGoal]['conversions'] ?? 0);
            } else {
                $sum += $metric === 'revenue' ? (float) $n['revenue'] : (int) $n[$metric];
            }
        }
        return $sum;
    }

    /** the key under which Matomo's reports count a saved campaign value (ReportLabel) */
    public static function reportKey(string $key): string
    {
        return CampaignKey::of(ReportLabel::of($key));
    }

    public static function addDays(string $date, int $days): string
    {
        return (new \DateTimeImmutable($date . ' 00:00:00', new \DateTimeZone('UTC')))->modify(sprintf('%+d days', $days))->format('Y-m-d');
    }
}
