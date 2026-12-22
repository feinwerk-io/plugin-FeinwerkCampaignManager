<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Widgets;

use Piwik\Plugins\FeinwerkCampaignManager\Categories\CampaignsCategory;

/**
 * The address of one of the plugin's pages for the website, period and segment the user is looking at.
 */
final class PageUrl
{
    /** @param array<string, string> $more further parameters of the page, e.g. campaignPage */
    public static function to(string $subcategoryId, int $idSite, string $period, string $date, string $segment = '', array $more = []): string
    {
        $period = ['idSite' => $idSite, 'period' => $period, 'date' => $date];
        $hash = $period + ($segment === '' ? [] : ['segment' => $segment]) + ['category' => CampaignsCategory::ID, 'subcategory' => $subcategoryId] + $more;
        return 'index.php?module=CoreHome&action=index&' . http_build_query($period, '', '&', PHP_QUERY_RFC3986)
            . '#?' . http_build_query($hash, '', '&', PHP_QUERY_RFC3986);
    }
}
