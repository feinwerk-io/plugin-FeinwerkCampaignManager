<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Widgets;

use Piwik\Common;
use Piwik\Container\StaticContainer;
use Piwik\Piwik;
use Piwik\Plugins\FeinwerkCampaignManager\Categories\CampaignsCategory;
use Piwik\Plugins\FeinwerkCampaignManager\Categories\CampaignOverviewSubcategory;
use Piwik\Plugins\FeinwerkCampaignManager\Feedback\FeedbackSettings;
use Piwik\Plugins\FeinwerkCampaignManager\Model\InstanceContext;
use Piwik\Site;
use Piwik\Widget\Widget;
use Piwik\Widget\WidgetConfig;

/**
 * Campaigns > Overview, the one Campaigns page: the campaigns of the website as cards by phase or as one table, with
 * their numbers, goals and warnings, and one page per campaign (Vue CampaignOverview, API
 * FeinwerkCampaignManager.getCampaigns and getCampaignResults).
 */
class GetCampaignOverview extends Widget
{
    public static function configure(WidgetConfig $config)
    {
        $config->setCategoryId(CampaignsCategory::ID);
        $config->setSubcategoryId(CampaignOverviewSubcategory::ID);
        $config->setName('FeinwerkCampaignManager_CampaignsOverview');
        $config->setOrder(1);
        $config->setIsWide();
        // a page of its own, not a dashboard widget: its buttons move between the Campaigns pages
        $config->setIsNotWidgetizable();
        $idSite = Common::getRequestVar('idSite', 0, 'int');
        $config->setIsEnabled($idSite > 0 && Piwik::isUserHasViewAccess($idSite));
    }

    public function render()
    {
        $idSite = Common::getRequestVar('idSite', 0, 'int');
        Piwik::checkUserHasViewAccess($idSite);
        return $this->renderTemplate('campaignOverview', [
            'idSite' => $idSite,
            'canWrite' => Piwik::isUserHasWriteAccess($idSite),
            'currency' => (string) Site::getCurrencyFor($idSite),
            'marketplaceUrl' => self::marketplaceUrl(),
            // Matomo stores site names HTML-escaped; Vue escapes again when it renders
            'siteName' => Common::unsanitizeInputValue((string) Site::getNameFor($idSite)),
            // the report of a campaign page's evolution graph (Marketing Campaigns Reporting replaces Matomo's own)
            'evolutionApiMethod' => StaticContainer::get(InstanceContext::class)->evolutionApiMethod(),
            // with Marketing Campaigns Reporting a campaign page has numbers for links with a link ID of their own
            'mcrActive' => StaticContainer::get(InstanceContext::class)->isMcrActive(),
            // segmented reports (devices, pages, goals) only where Matomo archives a segment on request
            'segmentReports' => StaticContainer::get(InstanceContext::class)->segmentReportsOnRequest(),
            'feedback' => FeedbackSettings::forPage(),
            // the kit's tip line after the feedback row (admins and super users, never in embeds)
            'promo' => WidgetProps::promo($idSite),
            // in its place on the result of an ad campaign
            'adPromo' => WidgetProps::adPromo(),
        ]);
    }

    /**
     * Marketing Campaigns Reporting's page in Matomo's Marketplace (where it is installed), for super users while the
     * Marketplace is active
     */
    private static function marketplaceUrl(): string
    {
        try {
            if (Piwik::hasUserSuperUserAccess() && \Piwik\Plugin\Manager::getInstance()->isPluginActivated('Marketplace')) {
                return 'index.php?module=Marketplace&action=overview#?popover=browsePluginDetail%243AMarketingCampaignsReporting';
            }
        } catch (\Throwable $e) {
            // no link then
        }
        return '';
    }
}
