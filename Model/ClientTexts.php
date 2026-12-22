<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Model;

/**
 * The texts the plugin's Vue parts translate in the browser. Matomo writes every client text into the HTML of each page
 * it renders, so the texts only the server uses (API errors, the link check's messages, server-rendered pages, menu
 * and settings labels, the tips' own sentences) stay out. A new key goes to the browser unless it matches SERVER_ONLY;
 * a test checks that the Vue code uses none of these. Pure: no Matomo classes.
 */
final class ClientTexts
{
    /** modules whose pages show the plugin's Vue parts: the reporting pages and the plugin's own admin pages */
    public const MODULES = ['CoreHome', 'FeinwerkCampaignManager'];

    /** keys (without the plugin prefix) the browser never needs */
    public const SERVER_ONLY = [
        '/^ApiError/',
        '/^Error(InvalidUrl|UnsupportedScheme|HasCampaignParameters)$/',
        '/^Warning[A-Z]/',
        '/^ConnectorInstaller/',
        '/^Setting[A-Z]/',
        '/^Promo(?!Dismiss$)/',
        '/^Premium(?!Trial)/',
        '/^WidgetRunning/',
        '/^(PluginName|SavedLinks|UrlBuilderNote)$/',
        '/^(Overview|LinkBuilder|Links|DataQuality)Help$/',
        '/^Platform(Menu|Disabled|WorkspaceEnded|Connected|Denied|StartAgain|ConnectFailed|BadMatomoUrl|Redirecting|Continue|NotConnectedApi|NoWebsite|RateLimited|NoQr)$/',
    ];

    /**
     * @param list<string> $keys the keys of en.json, without the plugin prefix
     * @return list<string> those the browser needs
     */
    public static function of(array $keys): array
    {
        return array_values(array_filter($keys, static function (string $key): bool {
            foreach (self::SERVER_ONLY as $pattern) {
                if (preg_match($pattern, $key)) {
                    return false;
                }
            }
            return true;
        }));
    }
}
