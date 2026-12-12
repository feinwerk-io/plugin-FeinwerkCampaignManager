<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Model;

use Piwik\Option;
use Piwik\Plugins\FeinwerkCampaignManager\Link\TemplateSet;

/**
 * Where a website's builder templates live: one Matomo option per website, kept only while the website's admins changed
 * something; without it the shipped templates apply.
 */
class TemplateStore
{
    public const PREFIX = 'fw_campaignmanager_templates_';

    public function load(int $idSite): TemplateSet
    {
        $raw = Option::get(self::PREFIX . $idSite);
        $stored = is_string($raw) && $raw !== '' ? json_decode($raw, true) : null;
        return TemplateSet::fromStored(is_array($stored) ? $stored : null);
    }

    public function save(int $idSite, TemplateSet $set): void
    {
        $stored = $set->toStored();
        if ($stored === null) {
            Option::delete(self::PREFIX . $idSite);
            return;
        }
        Option::set(self::PREFIX . $idSite, (string) json_encode($stored, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), 0);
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
