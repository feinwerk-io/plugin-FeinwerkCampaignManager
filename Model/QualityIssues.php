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
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\SpellingGroups;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Spellings;
use Piwik\Plugins\FeinwerkCampaignManager\Dao\CampaignDao;
use Piwik\Plugins\FeinwerkCampaignManager\Dao\LinkDao;

/**
 * The Datenqualität page: spelling variants among the campaign values of a period (counted by Matomo, used by saved
 * links, or with campaign details) and the values Matomo counted that no saved link and no details explain. Numbers
 * from Matomo's archived campaign report only (one request).
 */
class QualityIssues
{
    /** values without a saved link listed at most */
    public const UNEXPLAINED_MAX = 50;

    public function __construct(
        private CampaignReports $reports,
        private LinkDao $links,
        private CampaignDao $details,
        private WorkspaceCampaigns $workspace,
        private CampaignSpellings $spellings
    ) {
    }

    /**
     * Spelling groups that are no spelling variants: two or more known campaigns (with
     * details here, archived or not, or campaigns of the connected workspace) are distinct campaigns, never variants of
     * one another, so such a group goes; a group in which every value has its own saved links may be distinct campaigns
     * too, so it keeps its values but recommends none (maybeDistinct). The recommended spelling is the known campaign of
     * a group (reason "campaign"), else a value others already count with ("together"), else the first ("links",
     * "visits"); an archived campaign comes last. Pure.
     *
     * @param list<array{suggested: string, visits: int, values: list<array{value: string, savedLinks: int}>}> $groups
     * @param array<string, bool> $known campaign key => a known campaign
     * @param array<string|int, mixed> $counted campaign key => it has further spellings counted with it
     * @param array<string|int, mixed> $archived campaign key => its details are archived
     * @return list<array> the groups, each with maybeDistinct and reason
     */
    public static function sortOutDistinct(array $groups, array $known, array $counted = [], array $archived = []): array
    {
        $out = [];
        foreach ($groups as $group) {
            $values = (array) ($group['values'] ?? []);
            $knownCount = count(array_filter($values, static fn(array $v): bool => !empty($known[(string) $v['value']])));
            if ($knownCount >= 2) {
                continue;
            }
            $rank = static function (array $v) use ($known, $counted, $archived): int {
                $value = (string) $v['value'];
                return isset($archived[$value]) ? 3 : (!empty($known[$value]) ? 0 : (isset($counted[$value]) ? 1 : 2));
            };
            // a stable sort: behind the first the order stays as SpellingGroups made it
            usort($values, static fn(array $a, array $b): int => $rank($a) <=> $rank($b));
            if ($values !== []) {
                $group['values'] = $values;
                $group['suggested'] = (string) $values[0]['value'];
                $group['reason'] = ['campaign', 'together'][$rank($values[0])] ?? ((int) $values[0]['savedLinks'] > 0 ? 'links' : 'visits');
            }
            $group['maybeDistinct'] = $values !== []
                && count(array_filter($values, static fn(array $v): bool => (int) $v['savedLinks'] > 0)) === count($values);
            $out[] = $group;
        }
        return $out;
    }

    /**
     * @return array{variants: list<array>, together: list<array{campaign: string, visits: int, values: list<array>}>,
     *               unexplained: list<array{value: string, visits: int, conversions: int, spellings: list<string>}>,
     *               counts: array{variants: int, together: int, unexplained: int, unexplainedVisits: int,
     *               unexplainedApart: int, unexplainedApartVisits: int, campaignVisits: int}}
     */
    public function find(int $idSite, string $period, string $date, string $segment): array
    {
        $values = [];
        $entry = static fn(): array => ['visits' => 0, 'conversions' => 0, 'savedLinks' => 0, 'hasDetails' => false, 'archived' => false];
        // rows of an address that was encoded twice: the label still reads "summer+sale", although Matomo's reports show
        // the value of that name as "summer sale". They belong to no value, so nothing can count together with them
        $twice = [];
        foreach ($this->reports->forPeriod($idSite, $period, $date, $segment) as $key => $numbers) {
            $row = ['visits' => (int) $numbers['visits'], 'conversions' => (int) $numbers['conversions']] + $entry();
            if (Overview::reportKey((string) $key) === (string) $key) {
                $values[$key] = $row;
            } else {
                $twice[$key] = $row;
            }
        }
        foreach ($this->links->knownValues($idSite)['campaign'] ?? [] as $value => $links) {
            $key = CampaignKey::of((string) $value);
            if ($key === '') {
                continue;
            }
            $values[$key] = $values[$key] ?? $entry();
            $values[$key]['savedLinks'] += (int) $links;
        }
        // every campaign with details is a campaign of its own, archived or not
        $known = [];
        $archived = [];
        foreach ($this->details->all($idSite) as $row) {
            $key = (string) $row['campaign'];
            $known[$key] = true;
            if ($row['archived_at'] !== null) {
                $archived[$key] = true;
                if (isset($values[$key]) || isset($values[Overview::reportKey($key)])) {
                    $values[$key] = $values[$key] ?? $entry();
                    $values[$key]['archived'] = true;
                }
                continue;
            }
            $values[$key] = $values[$key] ?? $entry();
            $values[$key]['hasDetails'] = true;
        }

        // a campaign of the connected workspace is planned there, with links made there: it explains its value
        $workspace = array_fill_keys(array_map('strval', array_keys($this->workspace->forSite($idSite))), true);
        $known += $workspace;
        foreach (array_keys($workspace) as $key) {
            // so its row in the reports gets its name, also when they show it as another label
            if (!isset($values[$key]) && isset($values[Overview::reportKey((string) $key)])) {
                $values[$key] = $entry();
            }
        }
        // "summer+sale" and "summer sale" are one row in Matomo's reports, so one value here: the campaign of its own
        // gives the name, else the saved one; two campaigns of their own stay two
        foreach (array_keys($values) as $key) {
            $key = (string) $key;
            $reported = Overview::reportKey($key);
            if ($reported === $key || !isset($values[$key], $values[$reported])
                || ($values[$key]['savedLinks'] === 0 && !isset($known[$key])) || (isset($known[$key]) && isset($known[$reported]))
            ) {
                continue;
            }
            [$into, $from] = isset($known[$reported]) ? [$reported, $key] : [$key, $reported];
            $values[$into] = self::sum($values[$into], $values[$from]);
            unset($values[$from]);
        }
        // spellings counted together are one value from here on: only what is still open shows as a finding
        $spellings = $this->spellings->among($idSite, $known);
        $together = self::together($spellings, $values, $entry());
        foreach (array_keys($values) as $key) {
            $key = (string) $key;
            $campaign = $spellings->campaignOf($key);
            if ($campaign !== $key) {
                $values[$campaign] = self::sum($values[$campaign] ?? $entry(), $values[$key]);
                unset($values[$key]);
            }
        }
        $unexplained = [];
        foreach ($values + $twice as $key => $n) {
            if ($n['visits'] > 0 && $n['savedLinks'] === 0 && !$n['hasDetails'] && !isset($workspace[(string) $key])) {
                $unexplained[] = ['value' => (string) $key, 'visits' => $n['visits'], 'conversions' => $n['conversions'], 'spellings' => isset($values[$key]) ? $spellings->of((string) $key) : []];
            }
        }
        usort($unexplained, static fn(array $a, array $b): int => [$b['visits'], $a['value']] <=> [$a['visits'], $b['value']]);
        $variants = self::sortOutDistinct(SpellingGroups::of($values), $known, $spellings->groups(), $archived);
        // the unexplained values that stand in no variant group (those are counted with their group)
        $grouped = [];
        foreach ($variants as $group) {
            foreach ($group['values'] as $v) {
                $grouped[(string) $v['value']] = true;
            }
        }
        $apart = array_values(array_filter($unexplained, static fn(array $u): bool => !isset($grouped[$u['value']])));
        return [
            'variants' => $variants,
            'together' => $together,
            'unexplained' => array_slice($unexplained, 0, self::UNEXPLAINED_MAX),
            'counts' => [
                'variants' => count($variants),
                'together' => count($together),
                'unexplained' => count($unexplained),
                'unexplainedVisits' => array_sum(array_column($unexplained, 'visits')),
                'unexplainedApart' => count($apart),
                'unexplainedApartVisits' => array_sum(array_column($apart, 'visits')),
                'campaignVisits' => array_sum(array_column($values, 'visits')) + array_sum(array_column($twice, 'visits')),
            ],
        ];
    }

    /**
     * @param array{visits: int, conversions: int, savedLinks: int, hasDetails: bool, archived: bool} $a
     * @param array{visits: int, conversions: int, savedLinks: int, hasDetails: bool, archived: bool} $b
     * @return array{visits: int, conversions: int, savedLinks: int, hasDetails: bool, archived: bool} a with b's numbers
     */
    private static function sum(array $a, array $b): array
    {
        foreach (['visits', 'conversions', 'savedLinks'] as $n) {
            $a[$n] += $b[$n];
        }
        return $a;
    }

    /**
     * The campaigns with further spellings counted with them, each spelling with its own numbers.
     *
     * @param array<string|int, array{visits: int, conversions: int, savedLinks: int, hasDetails: bool, archived: bool}> $values
     * @param array{visits: int, conversions: int, savedLinks: int, hasDetails: bool, archived: bool} $none a value nobody counted
     * @return list<array{campaign: string, visits: int, values: list<array>}> most visits first; the campaign's own
     *         spelling first, then by visits; a value as its saved links write it
     */
    private static function together(Spellings $spellings, array $values, array $none): array
    {
        if ($spellings->isEmpty()) {
            return [];
        }
        // each value once, whatever form it has
        $byCampaign = [];
        foreach (array_keys($values) as $key) {
            $key = (string) $key;
            $campaign = $spellings->campaignOf($key);
            if ($campaign !== $key || $spellings->of($campaign) !== []) {
                $byCampaign[$campaign][Overview::reportKey($key)][] = $key;
            }
        }
        $out = [];
        foreach ($spellings->groups() as $campaign => $further) {
            $campaign = (string) $campaign;
            $rows = [];
            foreach (array_merge([Overview::reportKey($campaign)], $further) as $i => $label) {
                $row = ['value' => $i === 0 ? $campaign : $label] + $none;
                foreach ($byCampaign[$campaign][$label] ?? [] as $key) {
                    $row = self::sum($row, $values[$key]);
                    $row['hasDetails'] = $row['hasDetails'] || $values[$key]['hasDetails'];
                    $row['archived'] = $row['archived'] || $values[$key]['archived'];
                    if ($values[$key]['savedLinks'] > 0) {
                        $row['value'] = $key;
                    }
                }
                $rows[] = $row;
            }
            $own = array_shift($rows);
            usort($rows, static fn(array $a, array $b): int => [$b['visits'], $a['value']] <=> [$a['visits'], $b['value']]);
            array_unshift($rows, $own);
            $out[] = ['campaign' => $campaign, 'visits' => array_sum(array_column($rows, 'visits')), 'values' => $rows];
        }
        usort($out, static fn(array $a, array $b): int => [$b['visits'], $a['campaign']] <=> [$a['visits'], $b['campaign']]);
        return $out;
    }
}
