<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
namespace Piwik\Plugins\FeinwerkCampaignManager\Campaign;

/**
 * Which campaign values someone counts together as one campaign: a campaign and its further spellings. Every value is
 * known by the label Matomo's reports show it under (Overview::reportKey()): "summer+sale" and "summer sale" are one row
 * there and one value here. A spelling belongs to one campaign at most and never has spellings of its own, and a campaign
 * of its own (with details, or of the connected workspace) is never a spelling; whatever data the constructor gets, it
 * keeps these rules. A campaign is named as its details or the workspace write it, otherwise by its label. Pure.
 */
final class Spellings
{
    /** @var array<string, list<string>> campaign => the labels of its further spellings */
    private array $groups = [];
    /** @var array<string, string> label of a campaign with spellings, or of a spelling => that campaign */
    private array $campaignOf = [];
    /** @var array<string, string> label of a spelling => the report key its numbers are added to */
    private array $target = [];
    /** @var array<string, true> campaigns of their own */
    private array $own = [];

    /**
     * @param array<string|int, mixed> $groups campaign => list of its further spellings
     * @param list<string> $own campaign keys with details or in the connected workspace
     */
    public function __construct(array $groups = [], array $own = [])
    {
        $names = [];
        foreach ($own as $campaign) {
            $campaign = (string) $campaign;
            $this->own[$campaign] = true;
            $label = Overview::reportKey($campaign);
            // of two campaigns with one label the reports' row is the one written like it
            $names[$label] = $label === $campaign ? $campaign : ($names[$label] ?? $campaign);
        }
        /** @var array<string, string> $parent a spelling => the campaign it was stored with, both as labels */
        $parent = [];
        $root = static function (string $label) use (&$parent): string {
            while (isset($parent[$label])) {
                $label = $parent[$label];
            }
            return $label;
        };
        foreach ($groups as $campaign => $spellings) {
            $campaign = Overview::reportKey(CampaignKey::of((string) $campaign));
            foreach ($campaign === '' ? [] : (array) $spellings as $spelling) {
                $spelling = is_scalar($spelling) ? Overview::reportKey(CampaignKey::of((string) $spelling)) : '';
                if ($spelling !== '' && !isset($parent[$spelling]) && !isset($names[$spelling]) && $root($campaign) !== $spelling) {
                    $parent[$spelling] = $campaign;
                }
            }
        }
        foreach (array_keys($parent) as $spelling) {
            $label = $root((string) $spelling);
            $campaign = $names[$label] ?? $label;
            $this->groups[$campaign][] = (string) $spelling;
            $this->campaignOf[$label] = $campaign;
            $this->campaignOf[$spelling] = $campaign;
            $this->target[$spelling] = $label;
        }
    }

    public function isEmpty(): bool
    {
        return $this->groups === [];
    }

    /** @return array<string, list<string>> campaign => its further spellings */
    public function groups(): array
    {
        return $this->groups;
    }

    /** how many spellings count with another value */
    public function count(): int
    {
        return array_sum(array_map('count', $this->groups));
    }

    /** the campaign a value counts with, in any form it may have; the value itself when it stands alone */
    public function campaignOf(string $key): string
    {
        return isset($this->own[$key]) ? $key : ($this->campaignOf[Overview::reportKey($key)] ?? $key);
    }

    /** whether the value is a further spelling of another campaign */
    public function isSpelling(string $key): bool
    {
        return isset($this->target[Overview::reportKey($key)]);
    }

    /** @return list<string> the further spellings of a campaign as groups() names it, without itself */
    public function of(string $campaign): array
    {
        return $this->groups[$campaign] ?? [];
    }

    /**
     * Knowing the campaigns of their own: a spelling that became one (its details were saved later, or the workspace has
     * it) counts for itself again.
     *
     * @param list<string> $campaigns campaign keys with details or in the connected workspace
     */
    public function among(array $campaigns): self
    {
        return new self($this->groups, $campaigns);
    }

    /**
     * With further spellings for a campaign; spellings of theirs come along.
     *
     * @param list<string> $spellings
     */
    public function with(string $campaign, array $spellings): self
    {
        $groups = $this->groups;
        $campaign = $this->campaignOf($campaign);
        $all = $groups[$campaign] ?? [];
        foreach ($spellings as $spelling) {
            $of = $this->campaignOf($spelling);
            $all = array_merge($all, [$spelling], $of === $campaign ? [] : ($groups[$of] ?? []));
            if ($of !== $campaign) {
                unset($groups[$of]);
            }
        }
        $groups[$campaign] = $all;
        return new self($groups, array_map('strval', array_keys($this->own)));
    }

    /** @param string $spelling '' takes all spellings of the campaign apart */
    public function apart(string $campaign, string $spelling = ''): self
    {
        $groups = $this->groups;
        $campaign = $this->campaignOf($campaign);
        $groups[$campaign] = $spelling === '' ? [] : array_diff($groups[$campaign] ?? [], [Overview::reportKey($spelling)]);
        return new self($groups, array_map('strval', array_keys($this->own)));
    }

    /**
     * Report numbers with each spelling's row added to its campaign's.
     *
     * @param array<string, array{visits: int, conversions: int, revenue: float, goals: array<int, array{conversions: int, revenue: float}>}> $byKey
     *        report key => numbers (Numbers::all())
     * @return array<string, array{visits: int, conversions: int, revenue: float, goals: array<int, array{conversions: int, revenue: float}>}>
     */
    public function fold(array $byKey): array
    {
        foreach ($this->target as $from => $to) {
            if (isset($byKey[$from])) {
                $byKey[$to] = isset($byKey[$to]) ? Numbers::sum($byKey[$to], $byKey[$from]) : $byKey[$from];
                unset($byKey[$from]);
            }
        }
        return $byKey;
    }

    /**
     * The latest day per campaign, a spelling's day counted for its campaign.
     *
     * @param array<string, string> $days report key => YYYY-MM-DD
     * @return array<string, string>
     */
    public function foldDays(array $days): array
    {
        foreach ($this->target as $from => $to) {
            if (isset($days[$from])) {
                $days[$to] = max($days[$to] ?? '', $days[$from]);
                unset($days[$from]);
            }
        }
        return $days;
    }

    /**
     * The report keys to read for these campaigns' report keys: with the rows fold() adds to them.
     *
     * @param list<string> $reportKeys
     * @return list<string>
     */
    public function widened(array $reportKeys): array
    {
        $wanted = array_fill_keys($reportKeys, true);
        foreach ($this->target as $from => $to) {
            if (isset($wanted[$to])) {
                $wanted[$from] = true;
            }
        }
        return array_map('strval', array_keys($wanted));
    }
}
