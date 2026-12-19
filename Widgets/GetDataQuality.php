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
use Piwik\Plugins\FeinwerkCampaignManager\Categories\DataQualitySubcategory;
use Piwik\Plugins\FeinwerkCampaignManager\Feedback\FeedbackSettings;
use Piwik\Plugins\FeinwerkCampaignManager\Model\InstanceContext;
use Piwik\Widget\Widget;
use Piwik\Widget\WidgetConfig;

/**
 * Campaigns > Data quality: spelling variants and campaign values without a saved link (Vue DataQuality, API
 * FeinwerkCampaignManager.getQualityIssues).
 */
class GetDataQuality extends Widget
{
    public static function configure(WidgetConfig $config)
    {
        $config->setCategoryId(CampaignsCategory::ID);
        $config->setSubcategoryId(DataQualitySubcategory::ID);
        $config->setName('FeinwerkCampaignManager_DataQuality');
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
        return $this->renderTemplate('dataQuality', [
            'idSite' => $idSite,
            'canWrite' => Piwik::isUserHasWriteAccess($idSite),
            // a chosen segment that Matomo only processes in its archiving run gets a note
            'segmentReports' => StaticContainer::get(InstanceContext::class)->segmentReportsOnRequest(),
            'feedback' => FeedbackSettings::forPage(),
            // the kit's tip line after the feedback row (admins and super users, never in embeds)
            'promo' => WidgetProps::promo($idSite),
        ]);
    }
}
