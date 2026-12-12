<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Link;

/**
 * A template change that cannot be made: which parameter, why (code) and the details the readable message needs.
 * Codes: required, too_long (details max), too_many (details max), comma (details value), same_values (details key,
 * label, source, medium of the other template), not_found (details key), built_in (details key).
 */
final class TemplateError extends \InvalidArgumentException
{
    /**
     * @param array<string, string|int> $details
     */
    public function __construct(public readonly string $param, public readonly string $errorCode, public readonly array $details = [])
    {
        parent::__construct($param . ': ' . $errorCode);
    }
}
