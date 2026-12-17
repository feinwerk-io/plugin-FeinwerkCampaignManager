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
use Piwik\Plugins\FeinwerkCampaignManager\Link\LinkBasis;

/**
 * Visits, conversions and revenue per report row a saved link can be counted by (LinkBasis), from Matomo's archived
 * reports only: Referrers.getCampaigns (campaign rows, with expanded keyword rows on request) and Marketing Campaigns
 * Reporting's getId (link IDs). Labels are unescaped (the tracker may store them HTML-escaped) and folded like
 * LinkBasis::label(). A multi-period answer (a Map) is summed. Matomo's summary rows ("Others": the rows beyond the
 * archive's row limits) belong to no link and are left out. Callers name the rows they need ($wanted), so a page keeps
 * only those in memory, and the same request within one API call is read from Matomo once.
 */
class LinkReports
{
    /** @var array<string, array<string, array<string, array{visits: int, conversions: int, revenue: float}>>> */
    private array $memo = [];

    /**
     * @param array<string, true>|null $wanted LinkBasis id() => true: only these rows (null: all)
     * @return array<string, array{visits: int, conversions: int, revenue: float}> LinkBasis id() => numbers, for the
     *         campaign rows and, with $withKeywords, their keyword rows
     */
    public function campaigns(int $idSite, string $period, string $date, string $segment, bool $withKeywords, ?array $wanted = null): array
    {
        return self::summed($this->byTable('Referrers.getCampaigns', $idSite, $period, $date, $segment, $withKeywords, $wanted));
    }

    /**
     * @param array<string, true>|null $wanted see campaigns()
     * @return array<string, array{visits: int, conversions: int, revenue: float}> LinkBasis id() => numbers per link ID
     *         (Marketing Campaigns Reporting must be active)
     */
    public function linkIds(int $idSite, string $period, string $date, string $segment, ?array $wanted = null): array
    {
        return self::summed($this->byTable('MarketingCampaignsReporting.getId', $idSite, $period, $date, $segment, false, $wanted));
    }

    /**
     * Visits per report row and day, for telling a draft's first visit and a link's last one (all visits, no segment).
     *
     * @param array<string, true>|null $wanted see campaigns()
     * @return array<string, array<string, int>> YYYY-MM-DD => LinkBasis id() => visits
     */
    public function dailyVisits(int $idSite, string $from, string $to, bool $withKeywords, bool $withLinkIds, bool $withCampaigns = true, ?array $wanted = null): array
    {
        $days = [];
        // the campaign report only when a campaign or keyword row is needed (link IDs alone come from getId)
        $sources = $withCampaigns || $withKeywords ? [['Referrers.getCampaigns', $withKeywords]] : [];
        if ($withLinkIds) {
            $sources[] = ['MarketingCampaignsReporting.getId', false];
        }
        foreach ($sources as [$method, $expanded]) {
            foreach ($this->byTable($method, $idSite, 'day', $from . ',' . $to, '', $expanded, $wanted) as $day => $numbers) {
                foreach ($numbers as $id => $n) {
                    $days[$day][$id] = ($days[$day][$id] ?? 0) + $n['visits'];
                }
            }
        }
        return $days;
    }

    /**
     * One report request, its rows per table of the answer (per day for a day list), read once per API call.
     *
     * @param array<string, true>|null $wanted
     * @return array<string, array<string, array{visits: int, conversions: int, revenue: float}>> day (or table index) => id => numbers
     */
    private function byTable(string $method, int $idSite, string $period, string $date, string $segment, bool $expanded, ?array $wanted): array
    {
        if ($wanted !== null) {
            ksort($wanted);
        }
        $sig = implode("\x1e", [$method, $idSite, $period, $date, $segment, $expanded ? '1' : '0', $wanted === null ? '*' : implode("\x1f", array_keys($wanted))]);
        if (isset($this->memo[$sig])) {
            return $this->memo[$sig];
        }
        $out = [];
        foreach ($this->tables($this->request($method, $idSite, $period, $date, $segment, $expanded)) as $i => $one) {
            $p = $one->getMetadata('period');
            $day = $p && method_exists($p, 'getDateStart') ? $p->getDateStart()->toString('Y-m-d') : (string) $i;
            $numbers = $out[$day] ?? [];
            if ($method === 'Referrers.getCampaigns') {
                $this->collectCampaigns($one, $expanded, $numbers, $wanted);
            } else {
                $this->collectLinkIds($one, $numbers, $wanted);
            }
            $out[$day] = $numbers;
        }
        return $this->memo[$sig] = $out;
    }

    /**
     * @param array<string, array<string, array{visits: int, conversions: int, revenue: float}>> $byTable
     * @return array<string, array{visits: int, conversions: int, revenue: float}>
     */
    private static function summed(array $byTable): array
    {
        $out = [];
        foreach ($byTable as $numbers) {
            foreach ($numbers as $id => $n) {
                $sum = $out[$id] ?? ['visits' => 0, 'conversions' => 0, 'revenue' => 0.0];
                $sum['visits'] += $n['visits'];
                $sum['conversions'] += $n['conversions'];
                $sum['revenue'] += $n['revenue'];
                $out[$id] = $sum;
            }
        }
        return $out;
    }

    /**
     * @param array<string, array{visits: int, conversions: int, revenue: float}> $out
     * @param array<string, true>|null $wanted
     */
    private function collectCampaigns(DataTable $table, bool $withKeywords, array &$out, ?array $wanted): void
    {
        foreach ($table->getRowsWithoutSummaryRow() as $row) {
            $campaign = LinkBasis::label(Common::unsanitizeInputValue((string) $row->getColumn('label')));
            $id = LinkBasis::CAMPAIGN . ':' . $campaign;
            if ($wanted === null || isset($wanted[$id])) {
                self::add($out, $id, $row);
            }
            if (!$withKeywords) {
                continue;
            }
            $keywords = $row->getSubtable();
            if (!$keywords instanceof DataTable) {
                continue;
            }
            foreach ($keywords->getRowsWithoutSummaryRow() as $keywordRow) {
                $keyword = LinkBasis::label(Common::unsanitizeInputValue((string) $keywordRow->getColumn('label')));
                $id = LinkBasis::CAMPAIGN_KEYWORD . ':' . LinkBasis::pair($campaign, $keyword);
                if ($wanted === null || isset($wanted[$id])) {
                    self::add($out, $id, $keywordRow);
                }
            }
        }
    }

    /**
     * @param array<string, array{visits: int, conversions: int, revenue: float}> $out
     * @param array<string, true>|null $wanted
     */
    private function collectLinkIds(DataTable $table, array &$out, ?array $wanted): void
    {
        foreach ($table->getRowsWithoutSummaryRow() as $row) {
            $id = LinkBasis::LINK_ID . ':' . LinkBasis::label(Common::unsanitizeInputValue((string) $row->getColumn('label')));
            if ($wanted === null || isset($wanted[$id])) {
                self::add($out, $id, $row);
            }
        }
    }

    /** @return DataTable|DataTable\Map|mixed */
    protected function request(string $method, int $idSite, string $period, string $date, string $segment, bool $expanded)
    {
        return Request::processRequest($method, [
            'idSite' => $idSite,
            'period' => $period,
            'date' => $date,
            'segment' => $segment,
            'format' => 'original',
            'format_metrics' => 0,
            'filter_limit' => -1,
            'expanded' => $expanded ? 1 : 0,
            'flat' => 0,
            'totals' => 0,
        ], []);
    }

    /** @return list<DataTable> */
    private function tables($table): array
    {
        if ($table instanceof DataTable\Map) {
            $out = [];
            foreach ($table->getDataTables() as $one) {
                $out = array_merge($out, $this->tables($one));
            }
            return $out;
        }
        return $table instanceof DataTable ? [$table] : [];
    }

    /** @param array<string, array{visits: int, conversions: int, revenue: float}> $out */
    private static function add(array &$out, string $id, DataTable\Row $row): void
    {
        $numbers = $out[$id] ?? ['visits' => 0, 'conversions' => 0, 'revenue' => 0.0];
        $numbers['visits'] += (int) $row->getColumn('nb_visits');
        $numbers['conversions'] += (int) $row->getColumn('nb_conversions');
        $numbers['revenue'] += (float) $row->getColumn('revenue');
        $out[$id] = $numbers;
    }
}
