<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
namespace Piwik\Plugins\FeinwerkCampaignManager\Model;

use Piwik\Option;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Spellings;

/**
 * Where a website's spellings counted together live: one Matomo option per website, kept only while there are any.
 */
class SpellingStore
{
    public const PREFIX = 'fw_campaignmanager_spellings_';

    public function load(int $idSite): Spellings
    {
        $raw = Option::get(self::PREFIX . $idSite);
        $stored = is_string($raw) && $raw !== '' ? json_decode($raw, true) : null;
        return new Spellings(is_array($stored) ? $stored : []);
    }

    public function save(int $idSite, Spellings $spellings): void
    {
        if ($spellings->isEmpty()) {
            Option::delete(self::PREFIX . $idSite);
            return;
        }
        // an object also when every campaign value is a number ("2025"); plain ASCII, so no database character set cuts it
        Option::set(self::PREFIX . $idSite, (string) json_encode((object) $spellings->groups()), 0);
    }

    public function deleteSite(int $idSite): void
    {
        Option::delete(self::PREFIX . $idSite);
    }

    public static function deleteAll(): void
    {
        Option::deleteLike(self::PREFIX . '%');
    }
}
