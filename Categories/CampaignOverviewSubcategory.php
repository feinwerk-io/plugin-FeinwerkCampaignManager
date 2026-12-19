<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Categories;

use Piwik\Category\Subcategory;
use Piwik\Piwik;

/**
 * Campaigns > Overview, the one Campaigns page. Matomo sends an address whose subcategory no longer exists (the former
 * page All campaigns) to the first subcategory of the category in the order it finds the classes, which is the order
 * of the file names: this file's name sorts first, so such an address opens the overview, with its campaign page.
 */
class CampaignOverviewSubcategory extends Subcategory
{
    public const ID = 'FeinwerkCampaignManager_Overview';

    protected $categoryId = CampaignsCategory::ID;
    protected $id = self::ID;
    protected $order = 5;

    public function getHelp()
    {
        return '<p>' . Piwik::translate('FeinwerkCampaignManager_OverviewHelp') . '</p>';
    }
}
