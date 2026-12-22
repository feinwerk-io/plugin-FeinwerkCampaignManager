<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Model;

use Piwik\API\Request;
use Piwik\Common;
use Piwik\DataTable;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\CampaignKey;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Numbers;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Overview;

/**
 * Visits, conversions and revenue per campaign from Matomo's archived campaign report (Referrers.getCampaigns), never
 * from the log tables. Labels are folded to campaign keys (Numbers); stored labels can be HTML-escaped by the tracker
 * and are unescaped first. Matomo's summary row ("Others": the values beyond the archive's row limit) is no campaign
 * and is left out.
 *
 * Within one request every day is read once per website, segment and set of keys: a page that needs the same days for
 * its series, its phase and its goal reads them from Matomo only once.
 */
class CampaignReports
{
    /** @var array<string, array<string, array<string, array>>> slot => YYYY-MM-DD => key => numbers */
    private array $days = [];

    /**
     * @return array<string, array> key => numbers (Numbers::all()) of the period
     */
    public function forPeriod(int $idSite, string $period, string $date, string $segment): array
    {
        $table = $this->request($idSite, $period, $date, $segment);
        $numbers = new Numbers();
        if ($table instanceof DataTable\Map) {
            foreach ($table->getDataTables() as $one) {
                $this->collect($one, $numbers, null);
            }
        } elseif ($table instanceof DataTable) {
            $this->collect($table, $numbers, null);
        }
        return $numbers->all();
    }

    /**
     * @param list<string>|null $keys only these campaign keys (null: every campaign of the day)
     * @return array<string, array<string, array>> YYYY-MM-DD => key => numbers, one entry per day from $from to $to
     */
    public function daily(int $idSite, string $from, string $to, string $segment, ?array $keys = null): array
    {
        $wanted = $keys === null ? null : array_fill_keys(array_map('strval', $keys), true);
        $slot = $idSite . "\x1f" . $segment . "\x1f" . ($wanted === null ? '*' : implode("\x1f", array_keys($wanted)));
        $days = self::days($from, $to);
        if ($wanted !== null) {
            // days already read for every campaign hold these keys too
            $all = $this->days[$idSite . "\x1f" . $segment . "\x1f*"] ?? [];
            foreach ($days as $day) {
                if (isset($all[$day]) && !isset($this->days[$slot][$day])) {
                    $this->days[$slot][$day] = array_intersect_key($all[$day], $wanted);
                }
            }
        }
        $missing = array_values(array_filter($days, fn(string $day): bool => !isset($this->days[$slot][$day])));
        if ($missing !== []) {
            $first = $missing[0];
            $last = $missing[count($missing) - 1];
            $table = $this->request($idSite, 'day', $first . ',' . $last, $segment);
            $tables = $table instanceof DataTable\Map ? $table->getDataTables() : [$first => $table];
            foreach ($tables as $label => $one) {
                if (!$one instanceof DataTable) {
                    continue;
                }
                $period = $one->getMetadata('period');
                $day = $period && method_exists($period, 'getDateStart') ? $period->getDateStart()->toString('Y-m-d') : substr((string) $label, 0, 10);
                $numbers = new Numbers();
                $this->collect($one, $numbers, $wanted);
                $this->days[$slot][$day] = $numbers->all();
            }
            foreach ($missing as $day) {
                // a day Matomo did not answer has no visits
                $this->days[$slot][$day] = $this->days[$slot][$day] ?? [];
            }
        }
        $out = [];
        foreach ($days as $day) {
            $out[$day] = $this->days[$slot][$day];
        }
        return $out;
    }

    /**
     * The last day with a visit within the readable days (Overview::MAX_DAYS up to today), all visits.
     *
     * @param list<string> $keys report keys
     * @return array<string, string> key => YYYY-MM-DD; a key without a visit in these days is left out
     */
    public function lastVisits(int $idSite, array $keys, string $today): array
    {
        $out = [];
        foreach ($this->daily($idSite, Overview::addDays($today, -(Overview::MAX_DAYS - 1)), $today, '', $keys) as $day => $numbers) {
            foreach ($numbers as $key => $one) {
                if ($one['visits'] > 0) {
                    $out[(string) $key] = $day;
                }
            }
        }
        return $out;
    }

    /** @return list<string> every day from $from to $to (YYYY-MM-DD) */
    private static function days(string $from, string $to): array
    {
        $out = [];
        $day = new \DateTimeImmutable($from . ' 00:00:00', new \DateTimeZone('UTC'));
        $end = new \DateTimeImmutable($to . ' 00:00:00', new \DateTimeZone('UTC'));
        while ($day <= $end) {
            $out[] = $day->format('Y-m-d');
            $day = $day->modify('+1 day');
        }
        return $out;
    }

    /** @return DataTable|DataTable\Map */
    private function request(int $idSite, string $period, string $date, string $segment)
    {
        return Request::processRequest('Referrers.getCampaigns', [
            'idSite' => $idSite,
            'period' => $period,
            'date' => $date,
            'segment' => $segment,
            'format' => 'original',
            'format_metrics' => 0,
            'filter_limit' => -1,
            'expanded' => 0,
            'flat' => 0,
            'totals' => 0,
        ], []);
    }

    /**
     * @param array<string, true>|null $wanted only rows whose key is in it (null: all)
     */
    public static function collect(DataTable $table, Numbers $numbers, ?array $wanted): void
    {
        foreach ($table->getRowsWithoutSummaryRow() as $row) {
            $label = Common::unsanitizeInputValue((string) $row->getColumn('label'));
            if ($wanted !== null && !isset($wanted[CampaignKey::of($label)])) {
                continue;
            }
            $goals = [];
            $byGoal = $row->getColumn('goals');
            if (is_array($byGoal)) {
                foreach ($byGoal as $id => $metrics) {
                    if (!is_array($metrics) || !preg_match('/(\d+)$/', (string) $id, $m)) {
                        continue;
                    }
                    $goals[(int) $m[1]] = [
                        'conversions' => (int) ($metrics['nb_conversions'] ?? 0),
                        'revenue' => (float) ($metrics['revenue'] ?? 0),
                    ];
                }
            }
            $numbers->add(
                $label,
                (int) $row->getColumn('nb_visits'),
                (int) $row->getColumn('nb_conversions'),
                (float) $row->getColumn('revenue'),
                $goals
            );
        }
    }
}
