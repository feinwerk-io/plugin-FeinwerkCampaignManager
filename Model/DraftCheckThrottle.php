<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Model;

use Piwik\Cache;

/**
 * Remembers per website which drafts were looked at for a first visit, so reading the list, a link or a campaign page
 * does not read the same days of Matomo's reports again on every view: a draft's answer can only change when Matomo
 * archives again. Saving a link always looks (the lock must hold). Fails soft: without the cache every read looks.
 */
class DraftCheckThrottle
{
    /** a draft found without its first visit is looked at again after this many seconds at the earliest */
    public function seconds(): int
    {
        return 600;
    }

    /**
     * @param list<int> $idLinks
     * @return list<int> those of $idLinks looked at less than seconds() ago
     */
    public function recent(int $idSite, array $idLinks, int $now): array
    {
        if ($this->seconds() <= 0 || $idLinks === []) {
            return [];
        }
        $checked = $this->load($idSite);
        return array_values(array_filter($idLinks, fn(int $id): bool => isset($checked[$id]) && $checked[$id] > $now - $this->seconds()));
    }

    /** @param list<int> $idLinks looked at now and still drafts */
    public function remember(int $idSite, array $idLinks, int $now): void
    {
        if ($this->seconds() <= 0 || $idLinks === []) {
            return;
        }
        $checked = array_filter($this->load($idSite), fn(int $at): bool => $at > $now - $this->seconds());
        foreach ($idLinks as $id) {
            $checked[$id] = $now;
        }
        try {
            Cache::getLazyCache()->save(self::key($idSite), $checked, $this->seconds());
        } catch (\Throwable $e) {
            // nothing remembered: the next read looks again
        }
    }

    /** @return array<int, int> idLink => when it was looked at */
    private function load(int $idSite): array
    {
        try {
            $checked = Cache::getLazyCache()->fetch(self::key($idSite));
        } catch (\Throwable $e) {
            return [];
        }
        return is_array($checked) ? array_map('intval', $checked) : [];
    }

    private static function key(int $idSite): string
    {
        return 'FeinwerkCampaignManager_draftChecks_' . $idSite;
    }
}
