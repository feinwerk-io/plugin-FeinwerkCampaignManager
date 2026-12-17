<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager;

use Piwik\Common;
use Piwik\Db;
use Piwik\Option;
use Piwik\Plugins\FeinwerkCampaignManager\Dao\LinkDao;
use Piwik\Plugins\FeinwerkCampaignManager\Platform\Store;
use Piwik\Updater;
use Piwik\Updates as PiwikUpdates;

/**
 * 5.5.1: the tip line no longer suggests Feinwerk Campaigns once this Matomo has been connected to it, also after a
 * disconnect. A Matomo connected before this version gets the remembered flag now: from its connection, or from links
 * made in the platform when it disconnected earlier. Only an option of this plugin, no table change. Idempotent: nothing
 * when the flag is set or there is no sign of a connection.
 */
class Updates_5_5_1 extends PiwikUpdates
{
    public function doUpdate(Updater $updater): void
    {
        if (self::needsFlag()) {
            Option::set(Store::CONNECTED_ONCE, '1');
        }
    }

    /** whether the flag is missing although this Matomo was connected (a stored connection, or a platform link) */
    public static function needsFlag(): bool
    {
        if (Option::get(Store::CONNECTED_ONCE) === '1') {
            return false;
        }
        if ((new Store())->connection() !== null) {
            return true;
        }
        return (int) Db::fetchOne(
            'SELECT 1 FROM ' . Common::prefixTable(LinkDao::TABLE) . ' WHERE platform_link_id IS NOT NULL LIMIT 1'
        ) === 1;
    }
}
