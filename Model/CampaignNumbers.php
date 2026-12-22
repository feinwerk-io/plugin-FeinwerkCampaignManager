<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
namespace Piwik\Plugins\FeinwerkCampaignManager\Model;

use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Spellings;

/**
 * The numbers of CampaignReports with the spellings counted together added to their campaign: what the overview, the
 * campaign pages and goals read. CampaignReports itself stays as Matomo counts, for the data quality page and the
 * suggestions.
 */
class CampaignNumbers
{
    public function __construct(private CampaignReports $reports)
    {
    }

    /** @return array<string, array> report key => numbers of the period, see CampaignReports::forPeriod() */
    public function forPeriod(int $idSite, string $period, string $date, string $segment, Spellings $spellings): array
    {
        return $spellings->fold($this->reports->forPeriod($idSite, $period, $date, $segment));
    }

    /**
     * @param list<string>|null $keys only the campaigns with these report keys, their spellings included (null: all)
     * @return array<string, array<string, array>> YYYY-MM-DD => report key => numbers, see CampaignReports::daily()
     */
    public function daily(int $idSite, string $from, string $to, string $segment, Spellings $spellings, ?array $keys = null): array
    {
        $days = $this->reports->daily($idSite, $from, $to, $segment, $keys === null ? null : $spellings->widened($keys));
        return $spellings->isEmpty() ? $days : array_map([$spellings, 'fold'], $days);
    }

    /**
     * @param list<string> $keys report keys of campaigns
     * @return array<string, string> report key => the last day with a visit, see CampaignReports::lastVisits()
     */
    public function lastVisits(int $idSite, array $keys, string $today, Spellings $spellings): array
    {
        return $spellings->foldDays($this->reports->lastVisits($idSite, $spellings->widened($keys), $today));
    }
}
