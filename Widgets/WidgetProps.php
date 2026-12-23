<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Widgets;

use Piwik\Common;
use Piwik\Piwik;
use Piwik\Plugin\Manager;
use Piwik\Plugins\FeinwerkCampaignManager\Promo\AdCampaignLine;
use Piwik\Plugins\FeinwerkCampaignManager\Promo\PromoLine;

/**
 * What the plugin's pages get from PHP: the Feinwerk notice (the shared promotion kit), the tip line after the feedback
 * row at the end of the page (Vue PromoLine), and the way to Marketing Campaigns Reporting.
 */
final class WidgetProps
{
    /**
     * Marketing Campaigns Reporting's page in Matomo's Marketplace (where it is installed), for super users while the
     * Marketplace is active; '' for everyone else.
     */
    public static function marketplaceUrl(): string
    {
        try {
            if (Piwik::hasUserSuperUserAccess() && Manager::getInstance()->isPluginActivated('Marketplace')) {
                return 'index.php?module=Marketplace&action=overview#?popover=browsePluginDetail%243AMarketingCampaignsReporting';
            }
        } catch (\Throwable $e) {
            // no link then
        }
        return '';
    }

    /**
     * The tip line of this page for the current user and website (Promo\PromoLine::current()): null for users without
     * admin access, when promotions are switched off and in embeds.
     */
    public static function promo(int $idSite): ?array
    {
        return self::promoFor(self::isEmbedded(), static function () use ($idSite): ?array {
            return PromoLine::current($idSite);
        });
    }

    /** The line on the result of an ad campaign (Promo\AdCampaignLine), for the same users and pages as promo() */
    public static function adPromo(): ?array
    {
        return self::promoFor(self::isEmbedded(), [AdCampaignLine::class, 'current']);
    }

    /**
     * Null in embeds; a failing promotion empties only its own prop and never breaks the page. Pure.
     *
     * @param callable(): ?array $line
     */
    public static function promoFor(bool $embedded, callable $line): ?array
    {
        if ($embedded) {
            return null;
        }

        return self::guarded($line);
    }

    /** @param callable(): ?array $promotion */
    private static function guarded(callable $promotion): ?array
    {
        try {
            return $promotion();
        } catch (\Throwable $e) {
            return null;
        }
    }

    /**
     * Widgetize and other embeds (module=Widgetize or disableLink=1) show no notice; a failing check counts as embedded.
     */
    public static function isEmbedded(): bool
    {
        try {
            $module = trim(Common::getRequestVar('module', '', 'string')); // Matomo 6 does not trim
            $disableLink = Common::getRequestVar('disableLink', 0, 'int');

            return PromoLine::isEmbedded($module, $disableLink);
        } catch (\Throwable $e) {
            return true;
        }
    }
}
