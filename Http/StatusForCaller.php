<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Http;

/**
 * The HTTP status of the plugin's API errors: as given for scripts and AI clients; Matomo's own Ajax calls
 * (force_api_session=1, this plugin's pages) keep HTTP 200 with {result: error}, because Matomo 5.0 to 6.0 replace the
 * text of any error status there with "Something went wrong".
 */
trait StatusForCaller
{
    private static function statusFor(int $status): int
    {
        return (int) ($_POST['force_api_session'] ?? $_GET['force_api_session'] ?? 0) === 1 ? 0 : $status;
    }
}
