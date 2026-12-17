<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Link;

/**
 * Finds a known value that a new value is probably meant to be ("Newsletter" when "newsletter" exists). For many look-ups
 * against the same known values, of() folds them once and indexes them by their one-character deletions.
 */
final class NearDuplicates
{
    /** folded values shorter than this need an exact fold match; longer ones may be one edit away */
    public const MIN_LENGTH_FOR_TYPOS = 6;

    /** @var list<string> */
    private array $known = [];
    /** @var list<string> */
    private array $folded = [];
    /** @var array<string, int> value => its first position */
    private array $position = [];
    /** @var array<string, int> folded value => the first position with it */
    private array $byFold = [];
    /** @var array<string, list<int>> a folded value or one of its one-character deletions => positions */
    private array $byDeletion = [];
    /**
     * values too long for the deletion index, by their halves: for two values one edit apart, with m the shorter length,
     * h = floor(m / 2) and t = m - h, an edit at h or later leaves the first h characters alike, an earlier one the
     * last t. A value of length L meets values of length L - 1, L and L + 1, so it is filed for m = L and m = L - 1.
     *
     * @var array<string, list<int>> "m|h|first h" or "m|t|last t" => positions
     */
    private array $longByHalf = [];

    /** folded values longer than this stay out of the deletion index, which grows with the square of the length */
    private const INDEX_MAX_LENGTH = 32;

    /**
     * @param string[] $known the values already in use, most used first
     */
    public static function of(array $known): self
    {
        $index = new self();
        foreach (array_values($known) as $i => $value) {
            $value = (string) $value;
            $folded = ValueNormalizer::fold($value);
            $index->known[$i] = $value;
            $index->folded[$i] = $folded;
            $index->position[$value] = $index->position[$value] ?? $i;
            $index->byFold[$folded] = $index->byFold[$folded] ?? $i;
            $length = mb_strlen($folded, 'UTF-8');
            if ($length > self::INDEX_MAX_LENGTH) {
                foreach (self::halves($folded, $length) as $key) {
                    $index->longByHalf[$key][] = $i;
                }
            } elseif ($length >= self::MIN_LENGTH_FOR_TYPOS) {
                foreach (self::keys($folded) as $key) {
                    $index->byDeletion[$key][] = $i;
                }
            }
        }
        return $index;
    }

    /**
     * One look-up, one pass over the known values. For many look-ups against the same values build the index once
     * (of(), nearest()): it answers the same.
     *
     * @param string[] $known the values already in use, most used first
     * @return string|null the known spelling, or null when the value is the most used of its spellings or close to
     *                     nothing; a value that is known but rarer than a close spelling gets that spelling
     */
    public static function find(string $value, array $known): ?string
    {
        if ($value === '') {
            return null;
        }
        $known = array_values(array_map('strval', $known));
        $position = array_search($value, $known, true);
        if ($position !== false) {
            // only spellings used more often than this one count
            $known = array_slice($known, 0, (int) $position);
        }
        $folded = ValueNormalizer::fold($value);
        if ($folded === '') {
            return null;
        }
        $foldedKnown = array_map([ValueNormalizer::class, 'fold'], $known);
        foreach ($foldedKnown as $i => $other) {
            if ($other === $folded) {
                return $known[$i];
            }
        }
        if (mb_strlen($folded, 'UTF-8') < self::MIN_LENGTH_FOR_TYPOS) {
            return null;
        }
        foreach ($foldedKnown as $i => $other) {
            if (mb_strlen($other, 'UTF-8') >= self::MIN_LENGTH_FOR_TYPOS && self::oneEditApart($folded, $other)) {
                return $known[$i];
            }
        }
        return null;
    }

    /** see find() */
    public function nearest(string $value): ?string
    {
        if ($value === '') {
            return null;
        }
        // only spellings used more often than this one count
        $limit = $this->position[$value] ?? count($this->known);
        $folded = ValueNormalizer::fold($value);
        if ($folded === '') {
            return null;
        }
        if (isset($this->byFold[$folded]) && $this->byFold[$folded] < $limit) {
            return $this->known[$this->byFold[$folded]];
        }
        if (mb_strlen($folded, 'UTF-8') < self::MIN_LENGTH_FOR_TYPOS) {
            return null;
        }
        $candidates = [];
        // only a value of at least INDEX_MAX_LENGTH characters can be one edit from a longer one
        $length = mb_strlen($folded, 'UTF-8');
        if ($length >= self::INDEX_MAX_LENGTH) {
            foreach (self::halves($folded, $length) as $key) {
                foreach ($this->longByHalf[$key] ?? [] as $i) {
                    if ($i < $limit) {
                        $candidates[$i] = true;
                    }
                }
            }
        }
        // a value one edit from an indexed one is at most one character longer than the index holds
        $keys = mb_strlen($folded, 'UTF-8') <= self::INDEX_MAX_LENGTH + 1 ? self::keys($folded) : [];
        foreach ($keys as $key) {
            foreach ($this->byDeletion[$key] ?? [] as $i) {
                if ($i < $limit) {
                    $candidates[$i] = true;
                }
            }
        }
        ksort($candidates);
        foreach (array_keys($candidates) as $i) {
            if (self::oneEditApart($folded, $this->folded[$i])) {
                return $this->known[$i];
            }
        }
        return null;
    }

    /**
     * The keys of a value of $length characters in longByHalf: its halves for m = $length and m = $length - 1.
     *
     * @return list<string>
     */
    private static function halves(string $folded, int $length): array
    {
        $keys = [];
        foreach ([$length, $length - 1] as $m) {
            $h = intdiv($m, 2);
            $t = $m - $h;
            $keys[] = $m . '|h|' . mb_substr($folded, 0, $h, 'UTF-8');
            $keys[] = $m . '|t|' . mb_substr($folded, -$t, null, 'UTF-8');
        }
        return $keys;
    }

    /**
     * The value and every one-character deletion of it: two values one edit apart always share one of these.
     *
     * @return list<string>
     */
    private static function keys(string $folded): array
    {
        $chars = preg_split('//u', $folded, -1, PREG_SPLIT_NO_EMPTY) ?: [];
        $keys = [$folded => true];
        foreach (array_keys($chars) as $i) {
            $keys[implode('', array_slice($chars, 0, $i)) . implode('', array_slice($chars, $i + 1))] = true;
        }
        return array_map('strval', array_keys($keys));
    }

    /** whether one insertion, deletion or substitution turns one string into the other (multibyte safe) */
    private static function oneEditApart(string $a, string $b): bool
    {
        $a = preg_split('//u', $a, -1, PREG_SPLIT_NO_EMPTY) ?: [];
        $b = preg_split('//u', $b, -1, PREG_SPLIT_NO_EMPTY) ?: [];
        $la = count($a);
        $lb = count($b);
        if (abs($la - $lb) > 1 || $a === $b) {
            return false;
        }
        if ($la > $lb) {
            [$a, $b, $la, $lb] = [$b, $a, $lb, $la];
        }
        $i = 0;
        while ($i < $la && $a[$i] === $b[$i]) {
            $i++;
        }
        // a changed digit is another campaign (newsletter_2026_11, newsletter_2026_12), not a typing error
        if ($la === $lb) {
            return array_slice($a, $i + 1) === array_slice($b, $i + 1) && !ctype_digit($a[$i]) && !ctype_digit($b[$i]);
        }
        return array_slice($a, $i) === array_slice($b, $i + 1) && !ctype_digit($b[$i]);
    }
}
