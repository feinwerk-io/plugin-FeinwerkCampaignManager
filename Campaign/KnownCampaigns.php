<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Campaign;

use Piwik\Plugins\FeinwerkCampaignManager\Link\NearDuplicates;
use Piwik\Plugins\FeinwerkCampaignManager\Link\ValueNormalizer;

/**
 * The campaigns of a website a typed campaign value is compared with: those saved links use, those with campaign
 * details, and the values Matomo counted lately. Values are the same when Matomo's reports count them in one row
 * (Overview::reportKey()). Pure.
 */
final class KnownCampaigns
{
    /** a value only Matomo counted is a spelling to follow from this many visits on: below, it is rather the typo */
    public const COUNTED_MIN = 10;

    /** the typed value already counts together with the known one */
    public const TOGETHER = 'together';
    /** saved links use the known value */
    public const LINKS = 'links';
    /** the known value has campaign details */
    public const CAMPAIGN = 'campaign';
    /** Matomo counted visits of the known value */
    public const VISITS = 'visits';

    private Spellings $spellings;
    /** @var array<string, array<string|int, string>> reason => label => the value as written, most used first; no archived ones */
    private array $sources;
    /** @var array<string, true> labels of the campaigns someone chose: with details, or with further spellings */
    private array $own;
    /** @var array<string, true> labels of the archived ones */
    private array $archived;

    /**
     * @param list<string> $linked campaign values of the saved links, most used first
     * @param list<string> $planned campaigns with details, not archived
     * @param list<string> $archived campaigns with archived details; their saved links may still be there
     * @param array<string|int, int> $counted report key => visits lately, most visits first
     */
    public function __construct(array $linked = [], array $planned = [], array $archived = [], private array $counted = [], ?Spellings $spellings = null)
    {
        $this->spellings = $spellings ?? new Spellings();
        // the further spellings of an archived campaign lead nowhere either
        $this->archived = array_fill_keys(array_map([self::class, 'label'], $archived), true);
        foreach ($this->spellings->groups() as $campaign => $further) {
            if (isset($this->archived[self::label((string) $campaign)])) {
                $this->archived += array_fill_keys(array_map([self::class, 'label'], array_map('strval', $further)), true);
            }
        }
        $this->own = $this->archived
            + array_fill_keys(array_map([self::class, 'label'], $planned), true)
            + array_fill_keys(array_map([self::class, 'label'], array_map('strval', array_keys($this->spellings->groups()))), true);
        $this->sources = [
            self::LINKS => $this->byLabel($linked),
            self::CAMPAIGN => $this->byLabel($planned),
            self::VISITS => $this->byLabel($this->countedValues(self::COUNTED_MIN)),
        ];
    }

    /**
     * The campaign whose spelling a typed value should take, because it has the same letters or is one letter away. A
     * campaign with details and a value the saved links use most stand for themselves; so does one Matomo counted often,
     * except next to a link or details counted more often: then it is the typo. The answer gets no hint of its own.
     *
     * @return array{known: string, reason: string, visits: int}|null
     */
    public function similar(string $value): ?array
    {
        $hit = $this->step($value);
        return $hit === null ? null : $this->settled($hit);
    }

    /** whether links, details or Matomo's reports already have the value: a new spelling would split its campaign */
    public function isKnown(string $value): bool
    {
        $label = self::label($value);
        return isset($this->own[$label]) || isset($this->counted[$label]) || isset($this->sources[self::LINKS][$label]);
    }

    /** whether the value is an archived campaign: nothing to lead new links to */
    public function isArchived(string $value): bool
    {
        return isset($this->archived[self::label($value)]);
    }

    /**
     * The spelling in use for a value that has to change anyway, given as it would read then: here every counted value
     * will do, also one with few visits.
     *
     * @return array{known: string, reason: string, visits: int}|null
     */
    public function spellingFor(string $clean): ?array
    {
        if ($this->spellings->isSpelling($clean) && !$this->isArchived($clean)) {
            $campaign = $this->spellings->campaignOf($clean);
            return $this->settled($this->hit($campaign, $this->reasonOf($campaign)));
        }
        // saved links first, then campaign details: a planned campaign's spelling wins over a third one
        $sources = [self::VISITS => $this->byLabel($this->countedValues(1))] + $this->sources;
        $sources = [self::LINKS => $sources[self::LINKS], self::CAMPAIGN => $sources[self::CAMPAIGN], self::VISITS => $sources[self::VISITS]];
        $label = self::label($clean);
        foreach ($sources as $reason => $values) {
            if (isset($values[$label])) {
                return $this->settled($this->hit($values[$label], $reason));
            }
        }
        $near = self::nearest($label, $sources);
        return $near === null ? null : $this->settled($this->hit($near[0], $near[1]));
    }

    /** @return array{known: string, reason: string, visits: int}|null the next better spelling, null when there is none */
    private function step(string $value): ?array
    {
        $label = self::label($value);
        if (isset($this->own[$label])) {
            return null;
        }
        if ($this->spellings->isSpelling($value)) {
            return $this->hit($this->spellings->campaignOf($value), self::TOGETHER);
        }
        // a value the saved links use follows only one they use more often
        $sources = isset($this->sources[self::LINKS][$label]) ? [self::LINKS => $this->sources[self::LINKS]] : $this->sources;
        $visits = $this->counted[$label] ?? 0;
        if ($visits >= self::COUNTED_MIN) {
            // counted often: of the links and details it follows only those that count more, never a value that is only
            // counted; itself stays in the list, so links that use it more often keep their place before the others
            unset($sources[self::VISITS]);
            foreach ($sources as $reason => $values) {
                $sources[$reason] = array_filter($values, fn($known): bool => (string) $known === $label || $this->visitsOf((string) $known) > $visits, ARRAY_FILTER_USE_KEY);
            }
        }
        $near = self::nearest($label, $sources);
        $hit = $near === null ? null : $this->hit($near[0], $near[1]);
        return $hit === null || self::label($hit['known']) === $label ? null : $hit;
    }

    /**
     * Follows a spelling to the one it would lead to itself, so one click never leads to the next hint.
     *
     * @param array{known: string, reason: string, visits: int} $hit
     * @return array{known: string, reason: string, visits: int}
     */
    private function settled(array $hit): array
    {
        for ($i = 0; $i < 5; $i++) {
            $next = $this->step($hit['known']);
            if ($next === null) {
                break;
            }
            $hit = $next;
        }
        return $hit;
    }

    /**
     * The same letters win over one letter more or less, whatever the source; within each the sources keep their order.
     *
     * @param array<string, array<string|int, string>> $sources reason => label => value
     * @return array{0: string, 1: string}|null value and reason
     */
    private static function nearest(string $label, array $sources): ?array
    {
        $folded = ValueNormalizer::fold($label);
        if ($folded === '') {
            return null;
        }
        foreach ($sources as $reason => $values) {
            foreach ($values as $other => $value) {
                if ((string) $other === $label) {
                    // only values used more often than this one count
                    break;
                }
                if (ValueNormalizer::fold((string) $other) === $folded) {
                    return [$value, $reason];
                }
            }
        }
        foreach ($sources as $reason => $values) {
            $known = NearDuplicates::find($label, array_map('strval', array_keys($values)));
            if ($known !== null) {
                return [$values[$known], $reason];
            }
        }
        return null;
    }

    /** @return array{known: string, reason: string, visits: int} */
    private function hit(string $known, string $reason): array
    {
        // a spelling that counts with another campaign leads to that campaign
        $known = $this->spellings->isSpelling($known) ? $this->spellings->campaignOf($known) : $known;
        return ['known' => $known, 'reason' => $reason, 'visits' => $reason === self::VISITS ? $this->visitsOf($known) : 0];
    }

    /** the visits lately of a campaign with its further spellings, of a spelling with its campaign's */
    private function visitsOf(string $value): int
    {
        if ($this->spellings->isEmpty()) {
            return $this->counted[self::label($value)] ?? 0;
        }
        $campaign = $this->spellings->campaignOf($value);
        $visits = 0;
        foreach (array_unique(array_merge([self::label($campaign)], $this->spellings->of($campaign))) as $label) {
            $visits += $this->counted[$label] ?? 0;
        }
        return $visits;
    }

    /** where a campaign with further spellings is known from */
    private function reasonOf(string $campaign): string
    {
        foreach ($this->sources as $reason => $values) {
            if (isset($values[self::label($campaign)])) {
                return $reason;
            }
        }
        return self::CAMPAIGN;
    }

    /** @return list<string> */
    private function countedValues(int $min): array
    {
        // a value of digits only is an int key in PHP
        return array_map('strval', array_keys(array_filter($this->counted, static fn(int $visits): bool => $visits >= $min)));
    }

    /**
     * @param list<string> $values
     * @return array<string|int, string> label => the first value with it, without archived campaigns
     */
    private function byLabel(array $values): array
    {
        $out = [];
        foreach ($values as $value) {
            $out[self::label($value)] ??= $value;
        }
        return array_diff_key($out, $this->archived);
    }

    private static function label(string $value): string
    {
        return Overview::reportKey(CampaignKey::of($value));
    }
}
