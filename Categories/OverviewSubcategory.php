<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Categories;

use Piwik\Category\Subcategory;

/**
 * Retired on purpose. A file of this name belonged to an older version (the overview's subcategory, now
 * CampaignOverviewSubcategory). An update that copies the new files over the old ones keeps old files, and Matomo may
 * still list this class in its component cache; this inert class replaces the old one: an id of its own that no widget
 * uses, so Matomo shows no page for it and never registers the overview twice.
 */
class OverviewSubcategory extends Subcategory
{
    public const ID = 'FeinwerkCampaignManager_RetiredOverview';

    protected $categoryId = CampaignsCategory::ID;
    protected $id = self::ID;
    protected $order = 99;
}
