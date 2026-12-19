<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Link;

/**
 * Turns a link draft into a CheckedLink: cleans the values, builds the URL and collects errors and warnings.
 * Knows nothing of Matomo; the caller passes in what it read from the instance.
 */
final class LinkCheck
{
    /**
     * @param string[] $siteUrls the website's main and alias URLs
     * @param array<string, string[]> $knownValues field => values already in use on the website, most used first
     * @param bool $lowercase whether values are stored in lower case (the website's option)
     * @param array<string, string[]> $inUse field => further values in use (campaign details of the website): a value
     *                                       in use gets no hyphen hint, so a running campaign keeps its spelling
     */
    public function __construct(
        private ParameterSets $sets,
        private array $siteUrls,
        private array $knownValues,
        private bool $lowercase,
        private array $inUse = []
    ) {
    }

    /**
     * @param array<string, string> $values field => value as typed; fields missing here are empty
     * @throws \InvalidArgumentException for an unknown parameter set (naming the allowed ones) or an unknown field
     */
    public function check(string $targetUrl, string $setKey, array $values): CheckedLink
    {
        $set = $this->sets->get(trim($setKey));
        foreach (array_keys($values) as $field) {
            if (!Fields::isField((string) $field)) {
                throw new \InvalidArgumentException(sprintf('unknown field "%s", allowed: %s', $field, implode(', ', Fields::ALL)));
            }
        }

        $targetUrl = trim($targetUrl);
        $errors = [];
        $warnings = [];

        $problem = LinkUrl::problemOf($targetUrl);
        if ($problem !== null) {
            $errors[] = self::message('targetUrl', $problem, $problem === 'too_long' ? ['max' => LinkUrl::MAX_LENGTH] : []);
        } else {
            $present = LinkUrl::campaignParametersIn($targetUrl, $this->sets->allCampaignParameterNames());
            if ($present !== []) {
                sort($present);
                $errors[] = self::message('targetUrl', 'has_campaign_parameters', ['names' => $present]);
            }
            if (!SiteHosts::belongs($targetUrl, $this->siteUrls)) {
                $warnings[] = self::message('targetUrl', 'host_not_in_site', ['host' => mb_strtolower((string) parse_url($targetUrl, PHP_URL_HOST), 'UTF-8')]);
            }
        }

        $clean = [];
        foreach (Fields::ALL as $field) {
            $value = ValueNormalizer::normalize((string) ($values[$field] ?? ''), $this->lowercase);
            $clean[$field] = $value;

            if ($value === '') {
                if ($field === Fields::CAMPAIGN) {
                    $errors[] = self::message($field, 'required');
                }
                continue;
            }
            if (mb_strlen($value, 'UTF-8') > Fields::MAX_LENGTH) {
                $errors[] = self::message($field, 'too_long', ['max' => Fields::MAX_LENGTH]);
                continue;
            }

            if ($field !== Fields::ID) {
                $known = NearDuplicates::find($value, $this->knownValues[$field] ?? []);
                if ($known !== null) {
                    $warnings[] = self::message($field, 'near_duplicate', ['value' => $value, 'known' => $known]);
                } elseif ($field !== Fields::KEYWORD && ValueNormalizer::hyphenated($value) !== $value
                    && !$this->inUse($field, $value)) {
                    // spaces and "+" are encoded in the link and invite other spellings; keywords keep their words
                    $warnings = array_merge($warnings, $this->hyphenHint($field, $value));
                }
            }

            $name = $set->nameOf($field);
            if (!$this->sets->isRead($field, $name)) {
                $needs = !$this->sets->isMcrActive() && in_array($name, ParameterSets::MCR_DEFAULT[$field], true)
                    ? 'MarketingCampaignsReporting'
                    : null;
                $warnings[] = self::message($field, 'not_read', ['name' => $name, 'needs' => $needs]);
            }
        }

        $url = $errors === [] ? LinkUrl::build($targetUrl, $set, $clean) : null;
        return new CheckedLink($targetUrl, $set, $clean, $url, $errors, $warnings);
    }

    /** whether a saved link or the website's campaign details already use the value (case as the option says) */
    private function inUse(string $field, string $value): bool
    {
        $needle = mb_strtolower($value, 'UTF-8');
        foreach (array_merge($this->knownValues[$field] ?? [], $this->inUse[$field] ?? []) as $used) {
            if (mb_strtolower((string) $used, 'UTF-8') === $needle) {
                return true;
            }
        }
        return false;
    }

    /**
     * The hint for a value with spaces or "+": the value with hyphens, or, where that one is (close to) a spelling in
     * use, that spelling as a near duplicate, so one click never leads to the next warning.
     *
     * @return list<array{field: string, code: string, details: array}>
     */
    private function hyphenHint(string $field, string $value): array
    {
        $hyphenated = ValueNormalizer::hyphenated($value);
        if ($hyphenated === $value || $hyphenated === '') {
            return [];
        }
        // saved links first, then campaign details: a planned campaign's spelling wins over a third one
        $known = array_values(array_unique(array_merge($this->knownValues[$field] ?? [], $this->inUse[$field] ?? [])));
        $spelling = in_array($hyphenated, $known, true) ? $hyphenated : NearDuplicates::find($hyphenated, $known);
        return $spelling !== null
            ? [self::message($field, 'near_duplicate', ['value' => $value, 'known' => $spelling])]
            : [self::message($field, 'not_clean', ['value' => $value, 'clean' => $hyphenated])];
    }

    private static function message(string $field, string $code, array $details = []): array
    {
        return ['field' => $field, 'code' => $code, 'details' => $details];
    }
}
