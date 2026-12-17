<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Campaign;

/**
 * How Matomo's reports show a campaign value it tracked: the tracker decodes the link once, and the report decodes the
 * label like a URL once more (SafeDecodeLabel, Matomo 5.0 to 6.x). So "summer+sale" is reported as "summer sale" and
 * "50%25" as "50%". Saved values are compared with report rows in that form; what is stored stays as typed. Pure.
 */
final class ReportLabel
{
    public static function of(string $value): string
    {
        return strpbrk($value, '+%') === false ? $value : urldecode($value);
    }
}
