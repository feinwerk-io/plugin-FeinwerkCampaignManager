<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Model;

use Piwik\Plugins\FeinwerkCampaignManager\Campaign\CampaignKey;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Overview;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Spellings;
use Piwik\Plugins\FeinwerkCampaignManager\Dao\LinkDao;
use Piwik\Plugins\FeinwerkCampaignManager\Http\InvalidInputException;
use Piwik\Plugins\FeinwerkCampaignManager\Http\NotFoundException;
use Piwik\Plugins\FeinwerkCampaignManager\Link\LinkBasis;
use Piwik\Plugins\FeinwerkCampaignManager\Link\LinkShares;

/**
 * The numbers of one campaign over its own days (the campaign page): from its start date, or else its first visit in
 * the days that can be read, to its end date or today, at most Overview::MAX_DAYS. Day archives only, so cron archiving
 * is enough: the campaign report per day, its saved links' numbers over the same days, and for links counted by their
 * own link ID the last day with a visit. Every report is read once per page and kept only for this campaign's rows; the
 * goal counts over the same days as the numbers, so an older campaign's result does not depend on today's window.
 */
class CampaignResults
{
    /** a live link with an own link ID and no visit for this many days gets the warning link_quiet */
    public const LINK_QUIET_DAYS = 5;

    public function __construct(
        private CampaignService $campaigns,
        private CampaignNumbers $numbers,
        private LinkDao $links,
        private LinkResults $linkResults,
        private LinkReports $linkReports,
        private LinkLiveDetector $detector,
        private InstanceContext $context,
        private Today $today,
        private Messages $messages
    ) {
    }

    /**
     * @return array see API::getCampaignResults
     */
    public function find(int $idSite, string $campaign, string $segment, string $now): array
    {
        $key = CampaignKey::of($campaign);
        if ($key === '') {
            throw new InvalidInputException($this->messages->campaignRequired());
        }
        if (mb_strlen($key, 'UTF-8') > CampaignService::TEXT_MAX) {
            throw new InvalidInputException($this->messages->textTooLong('campaign', CampaignService::TEXT_MAX));
        }
        // a further spelling answers with the campaign it counts with: links to its page keep working
        $spellings = $this->campaigns->spellings($idSite);
        $key = $spellings->campaignOf($key);
        // the label Matomo's reports count the value under ("summer+sale" as "summer sale")
        $reported = Overview::reportKey($key);
        $today = $this->today->forSite($idSite);
        $details = $this->detailsOf($idSite, $key);
        $start = $details['startDate'] ?? null;
        $end = $details['endDate'] ?? null;
        $to = $end !== null && $end < $today ? $end : $today;
        $cap = Overview::addDays($to, -(Overview::MAX_DAYS - 1));

        $series = [];
        $from = $to;
        $complete = true;
        $daily = [];
        $plain = [];
        $readFrom = null;
        if ($start !== null && $start > $today) {
            // not started yet: nothing to count
            $from = $start;
            $to = $start;
        } else {
            $readFrom = max($start ?? $cap, $cap);
            $daily = $this->numbers->daily($idSite, $readFrom, $to, $segment, $spellings, [$reported]);
            ksort($daily);
            // the campaign's own days, first visit and goal count all visits; the numbers shown keep the segment
            $plain = $segment === '' ? $daily : $this->numbers->daily($idSite, $readFrom, $to, '', $spellings, [$reported]);
            ksort($plain);
            $firstVisit = null;
            foreach ($plain as $day => $numbers) {
                $n = $numbers[$reported] ?? null;
                if ($firstVisit === null && $n !== null && (int) $n['visits'] > 0) {
                    $firstVisit = (string) $day;
                }
            }
            $from = $start !== null ? $readFrom : ($firstVisit ?? $to);
            $complete = $start !== null ? $start >= $cap : ($firstVisit === null || $firstVisit > $cap);
            foreach ($daily as $day => $numbers) {
                if ((string) $day < $from) {
                    continue;
                }
                $n = $numbers[$reported] ?? ['visits' => 0, 'conversions' => 0, 'revenue' => 0.0];
                $series[] = ['day' => (string) $day, 'visits' => (int) $n['visits'], 'conversions' => (int) $n['conversions'], 'revenue' => round((float) $n['revenue'], 2)];
            }
        }

        // the period numbers of the row are the series' (not started: none yet)
        $numbers = ['visits' => 0, 'conversions' => 0, 'revenue' => 0.0, 'goals' => []];
        foreach ($daily as $day => $byKey) {
            $n = $byKey[$reported] ?? null;
            if ($n === null || (string) $day < $from) {
                continue;
            }
            $numbers['visits'] += (int) $n['visits'];
            $numbers['conversions'] += (int) $n['conversions'];
            $numbers['revenue'] += (float) $n['revenue'];
        }
        try {
            $row = $this->campaigns->rowOf($idSite, $key, $numbers['visits'] > 0 ? [$reported => $numbers] : [], $spellings);
        } catch (NotFoundException $e) {
            throw new NotFoundException($this->messages->campaignNoData($key, $idSite));
        }
        $notStarted = $start !== null && $start > $today;
        $goalDetails = $this->campaigns->detailsFor($idSite, $key);
        if (!$notStarted && $goalDetails !== null && $readFrom !== null) {
            $goalDetails['startDate'] = $row['startDate'];
            $goalDetails['endDate'] = $row['endDate'];
            $row['goal'] = Overview::goal($goalDetails, $plain, $reported, $readFrom, $today);
        }
        $links = $this->detector->refresh($idSite, $this->links->activeByCampaign($idSite, $this->linkValues($idSite, $key, $spellings)), $now);
        $results = [];
        if (!$notStarted) {
            foreach ($this->linkResults->forRows($idSite, $links, 'day', $from . ',' . $to, $segment) as $r) {
                $results[$r['idLink']] = $r;
            }
        }
        $lastVisits = $notStarted ? [] : $this->lastVisits($idSite, $links, $from, $to);

        $warnings = [];
        $linkRows = [];
        foreach ($links as $link) {
            $id = (int) $link['idlink'];
            $presented = LinkPresenter::link($link, $today);
            $last = $lastVisits[$id] ?? null;
            // the days are read up to the campaign's end: after it, a quiet link says nothing
            if ($last !== null && $to >= $today && $presented['status'] === 'live' && $last < Overview::addDays($today, -self::LINK_QUIET_DAYS)) {
                $warnings[] = ['code' => 'link_quiet', 'idLink' => $id, 'lastVisitDay' => $last];
            }
            $linkRows[] = ['link' => $presented, 'results' => $results[$id] ?? null, 'lastVisitDay' => $last];
        }

        return [
            'campaign' => $row,
            'window' => ['from' => $from, 'to' => $to, 'complete' => $complete],
            'totals' => [
                'visits' => array_sum(array_column($series, 'visits')),
                'conversions' => array_sum(array_column($series, 'conversions')),
                'revenue' => round(array_sum(array_column($series, 'revenue')), 2),
            ],
            'series' => $series,
            'links' => $linkRows,
            'warnings' => $warnings,
        ];
    }

    /**
     * The campaign values of the saved links that count with the campaign, in every form a link may write them.
     *
     * @return non-empty-list<string> campaign keys
     */
    private function linkValues(int $idSite, string $key, Spellings $spellings): array
    {
        $values = [$key => true];
        foreach ($spellings->of($key) === [] ? [] : $this->links->basisValues($idSite) as $row) {
            $value = CampaignKey::of((string) $row['campaign']);
            if ($spellings->campaignOf($value) === $key) {
                $values[$value] = true;
            }
        }
        return array_map('strval', array_keys($values));
    }

    /** @return array<string, mixed>|null the campaign's details as Overview reads them */
    private function detailsOf(int $idSite, string $key): ?array
    {
        try {
            $row = $this->campaigns->details($idSite, $key);
        } catch (NotFoundException $e) {
            return null;
        }
        return [
            'startDate' => $row['start_date'] === null ? null : (string) $row['start_date'],
            'endDate' => $row['end_date'] === null ? null : (string) $row['end_date'],
        ];
    }

    /**
     * The last day with a visit, only for links counted by their own link ID that no other saved link carries (a shared
     * row says nothing about one link); all visits, whatever segment the page uses
     *
     * @param list<array> $links
     * @return array<int, string> idLink => YYYY-MM-DD
     */
    private function lastVisits(int $idSite, array $links, string $from, string $to): array
    {
        if (!$this->context->isMcrActive() || $from > $to) {
            return [];
        }
        $ids = [];
        // the rows of all the campaign's links, as LinkResults asks for them: without a segment one read serves both
        $wanted = [];
        $shares = new LinkShares($this->links->basisValues($idSite));
        foreach ($links as $link) {
            $basis = LinkBasis::of((string) $link['campaign'], (string) $link['keyword'], (string) $link['campaign_id'], true);
            $wanted[$basis->id()] = true;
            // only an ID no other saved link carries says something about this one link
            if ($basis->type === LinkBasis::LINK_ID && $shares->count($basis) === 1) {
                $ids[(int) $link['idlink']] = $basis->id();
            }
        }
        if ($ids === []) {
            return [];
        }
        $daily = $this->linkReports->dailyVisits($idSite, $from, $to, false, true, false, $wanted);
        krsort($daily);
        $out = [];
        foreach ($ids as $idLink => $basisId) {
            foreach ($daily as $day => $visits) {
                if (($visits[$basisId] ?? 0) > 0) {
                    $out[$idLink] = (string) $day;
                    break;
                }
            }
        }
        return $out;
    }
}
