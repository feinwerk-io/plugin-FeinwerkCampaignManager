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
use Piwik\Log\LoggerInterface;
use Piwik\Piwik;
use Piwik\Plugins\FeinwerkCampaignManager\Categories\CampaignOverviewSubcategory;
use Piwik\Plugins\FeinwerkCampaignManager\Categories\CampaignsCategory;
use Piwik\Plugins\FeinwerkCampaignManager\Categories\LinkBuilderSubcategory;
use Piwik\Plugins\FeinwerkCampaignManager\Feedback\FeedbackSettings;
use Piwik\Plugins\FeinwerkCampaignManager\Model\InstanceContext;
use Piwik\Plugins\FeinwerkCampaignManager\Model\RunningCampaigns;
use Piwik\Widget\Widget;
use Piwik\Widget\WidgetConfig;

/**
 * Dashboard widget "Running campaigns": the running campaigns of the overview with their visits in the selected period,
 * goal progress and warnings, each name leading to its campaign page. Offered in the widget picker only (no
 * subcategory, so it stands on no page), written on the server, because embeds carry none of the browser texts.
 */
class GetRunningCampaigns extends Widget
{
    public static function configure(WidgetConfig $config)
    {
        $config->setCategoryId(CampaignsCategory::ID);
        $config->setName('FeinwerkCampaignManager_WidgetRunning');
        $config->setOrder(1);
        $idSite = Common::getRequestVar('idSite', 0, 'int');
        $config->setIsEnabled($idSite > 0 && Piwik::isUserHasViewAccess($idSite));
    }

    public function render()
    {
        $idSite = Common::getRequestVar('idSite', 0, 'int');
        Piwik::checkUserHasViewAccess($idSite);
        $period = trim(Common::getRequestVar('period', 'day', 'string'));
        $date = trim(Common::getRequestVar('date', 'yesterday', 'string'));
        $segment = trim(\Piwik\API\Request::getRawSegmentFromRequest() ?: '');
        // an embed shows the campaigns alone: its readers need not have access to Matomo's pages
        $embedded = WidgetProps::isEmbedded();
        $page = static fn(string $subcategory, array $more = []): ?string => $embedded ? null : PageUrl::to(
            $subcategory,
            $idSite,
            $period,
            $date,
            // the reports take the segment as it came, still encoded; the address is encoded as a whole
            urldecode($segment),
            $more
        );

        $shown = null;
        try {
            $shown = StaticContainer::get(RunningCampaigns::class)->forWidget($idSite, $period, $date, $segment);
            foreach ($shown['rows'] as &$row) {
                $row['url'] = $page(CampaignOverviewSubcategory::ID, ['campaignPage' => $row['campaign']]);
            }
            unset($row);
        } catch (\Throwable $e) {
            // one widget never breaks the dashboard: a line instead of Matomo's error box
            StaticContainer::get(LoggerInterface::class)->info('FeinwerkCampaignManager: running campaigns not readable: {message}', ['message' => $e->getMessage()]);
        }

        return $this->renderTemplate('runningCampaigns', [
            'shown' => $shown,
            'segmentWaits' => $segment !== '' && !StaticContainer::get(InstanceContext::class)->segmentReportsOnRequest(),
            'overviewUrl' => $page(CampaignOverviewSubcategory::ID),
            'builderUrl' => $page(LinkBuilderSubcategory::ID),
            'idSite' => $idSite,
            'feedback' => $embedded || Piwik::isUserIsAnonymous() ? null : FeedbackSettings::forPage(),
        ]);
    }
}
