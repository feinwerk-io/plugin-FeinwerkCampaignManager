<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Widgets;

use Piwik\Widget\Widget;
use Piwik\Widget\WidgetConfig;

/**
 * Retired on purpose. A file of this name belonged to an older version (the widget of the page All campaigns). An
 * update that copies the new files over the old ones keeps old files; this inert widget replaces the old one and is
 * never listed.
 */
class GetCampaignPages extends Widget
{
    public static function configure(WidgetConfig $config)
    {
        $config->setIsEnabled(false);
    }
}
