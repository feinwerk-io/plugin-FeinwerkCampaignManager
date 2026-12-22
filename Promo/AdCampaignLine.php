<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Promo;

/**
 * The line on the result of an ad campaign: the kit's Conversions API message, which brings Matomo's conversions to the
 * ad accounts, in the place of the page's tip line. Same audience, off switches, free trial and hiding as the tip line; not where
 * the plugin is installed. Goals count as well as orders, so the website needs no ecommerce here.
 */
final class AdCampaignLine
{
    public const MESSAGE = 'capi';

    /** for the current user, null when nothing is shown */
    public static function current(): ?array
    {
        if (!PromoLine::shownToCurrentUser()) {
            return null;
        }
        return self::lineFor([PromoLine::class, 'isInstalled'], PromoLine::demo(), [\Piwik\Piwik::class, 'translate'], PromoLine::language());
    }

    /**
     * Pure with `$offer`.
     *
     * @param callable(string): bool $isInstalled
     * @param callable(string): string $translate
     * @param callable|null $offer test seam: the plugin's free trial (PromoLine::offerFor())
     */
    public static function lineFor(callable $isInstalled, bool $demo, callable $translate, string $language, ?callable $offer = null): ?array
    {
        if (!$demo && $isInstalled(PromoLine::MESSAGES[self::MESSAGE]['product'])) {
            return null;
        }
        return PromoLine::variables(self::MESSAGE, $language, $translate, 'line', $demo, null, PromoLine::offerFor(self::MESSAGE, $offer));
    }
}
