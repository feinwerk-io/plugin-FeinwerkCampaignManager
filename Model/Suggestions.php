<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Model;

use Piwik\Plugins\FeinwerkCampaignManager\Campaign\CampaignKey;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\KnownCampaigns;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Overview;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Spellings;
use Piwik\Plugins\FeinwerkCampaignManager\Dao\CampaignDao;
use Piwik\Plugins\FeinwerkCampaignManager\Link\NearDuplicates;

/**
 * The campaign values the link builder suggests: the planned campaigns first, then what saved links use, then what
 * Matomo counted in the last 30 days. A spelling counted together with a campaign stands under that campaign.
 */
class Suggestions
{
    public function __construct(
        private CountedCampaigns $counted,
        private CampaignDao $campaigns,
        private CampaignSpellings $spellings,
        private Today $today
    ) {
    }

    /**
     * Campaigns with details that are neither archived nor over, the last changed first, then the values of the saved
     * links, those of archived campaigns left out.
     *
     * @param array<string|int, int> $linked campaign value => links, most used first
     * @return array<string, array{value: string, links: int, source: string, visits: int}> report key => suggestion
     */
    public function known(int $idSite, array $linked): array
    {
        $today = $this->today->forSite($idSite);
        $details = $this->campaigns->all($idSite);
        $archived = self::archived($details);
        $planned = array_filter(
            $details,
            static fn(array $row): bool => $row['archived_at'] === null && ($row['end_date'] === null || $row['end_date'] >= $today)
        );
        usort($planned, static fn(array $a, array $b): int => [$b['updated_at'], $a['campaign']] <=> [$a['updated_at'], $b['campaign']]);
        $out = [];
        foreach ($planned as $row) {
            $value = (string) $row['campaign'];
            $out[Overview::reportKey(CampaignKey::of($value))] = ['value' => $value, 'links' => 0, 'source' => 'campaign', 'visits' => 0];
        }
        $spellings = $this->spellings->forSite($idSite);
        foreach ($linked as $value => $links) {
            $value = self::counts($spellings, (string) $value);
            $label = Overview::reportKey(CampaignKey::of($value));
            if (isset($archived[$label])) {
                continue;
            }
            $out[$label] ??= ['value' => $value, 'links' => 0, 'source' => 'links', 'visits' => 0];
            $out[$label]['links'] += (int) $links;
        }
        return $out;
    }

    /**
     * What only Matomo counted, most visits first: without archived campaigns, the known values and spellings close to
     * one, and without the few visits of a spelling close to one counted often. The builder's hint warns about these.
     *
     * @param array<string|int, array{value: string}> $known report key => suggestion, of known()
     * @return list<array{value: string, links: int, source: string, visits: int}>
     */
    public function counted(int $idSite, array $known): array
    {
        $spellings = $this->spellings->forSite($idSite);
        $details = $this->campaigns->all($idSite);
        $archived = self::archived($details);
        // a campaign that is over is not planned any more, but a typo of it stays a typo
        $own = [];
        foreach ($details as $row) {
            $own[Overview::reportKey((string) $row['campaign'])] = true;
        }
        $own = array_diff_key($own, $archived);
        $near = NearDuplicates::of(array_map('strval', array_keys($known + $own)));
        $visits = [];
        foreach ($this->counted->visits($idSite) as $key => $count) {
            $value = self::counts($spellings, (string) $key);
            $label = Overview::reportKey($value);
            if (!isset($known[$label]) && !isset($archived[$label]) && (isset($own[$label]) || $near->nearest($value) === null)) {
                $visits[$value] = ($visits[$value] ?? 0) + $count;
            }
        }
        arsort($visits);
        $often = NearDuplicates::of(array_map(
            'strval',
            array_keys(array_filter($visits, static fn(int $count): bool => $count >= KnownCampaigns::COUNTED_MIN))
        ));
        $out = [];
        foreach ($visits as $value => $count) {
            if ($count < KnownCampaigns::COUNTED_MIN && !isset($own[Overview::reportKey((string) $value)]) && $often->nearest((string) $value) !== null) {
                continue;
            }
            // a value of digits only ("2025") comes back as an int array key: the API answers text
            $out[] = ['value' => (string) $value, 'links' => 0, 'source' => 'report', 'visits' => $count];
        }
        return $out;
    }

    /**
     * @param list<array> $details
     * @return array<string, true> report keys of the archived campaigns
     */
    private static function archived(array $details): array
    {
        $out = [];
        foreach ($details as $row) {
            if ($row['archived_at'] !== null) {
                $out[Overview::reportKey((string) $row['campaign'])] = true;
            }
        }
        return $out;
    }

    /** the value itself, or the campaign it counts with */
    private static function counts(Spellings $spellings, string $value): string
    {
        return $spellings->isSpelling($value) ? $spellings->campaignOf($value) : $value;
    }
}
