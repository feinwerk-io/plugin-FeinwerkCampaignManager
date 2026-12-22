<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Model;

use Piwik\Cache;
use Piwik\Container\StaticContainer;
use Piwik\Log\LoggerInterface;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Overview;

/**
 * The campaign values Matomo counted in the last 30 days up to yesterday, with their visits. Day archives only (cron
 * archiving is enough), and only of finished days, so no reader waits for today's to be processed; fails soft to none.
 * Kept per website and day for an hour, because the link builder checks a value on every change of the form.
 */
class CountedCampaigns
{
    public const DAYS = 30;
    /** more values than this are not kept: the ones with the fewest visits go */
    public const VALUES_MAX = 2000;

    /** @var array<int, array<string|int, int>> */
    private array $read = [];

    public function __construct(private CampaignReports $reports, private Today $today)
    {
    }

    /** how long the values of a website are kept */
    public function seconds(): int
    {
        return 3600;
    }

    /** @return array<string|int, int> report key => visits, most visits first (a key of digits only is an int in PHP) */
    public function visits(int $idSite): array
    {
        if (!isset($this->read[$idSite])) {
            $today = $this->today->forSite($idSite);
            $this->read[$idSite] = $this->kept($idSite, $today) ?? $this->fromReports($idSite, $today);
        }
        return $this->read[$idSite];
    }

    /** @return array<string|int, int>|null */
    private function kept(int $idSite, string $today): ?array
    {
        try {
            $kept = $this->seconds() > 0 ? Cache::getLazyCache()->fetch(self::key($idSite, $today)) : false;
        } catch (\Throwable $e) {
            return null;
        }
        return is_array($kept) ? array_map('intval', $kept) : null;
    }

    /** @return array<string|int, int> */
    private function fromReports(int $idSite, string $today): array
    {
        [$from, $to] = [Overview::addDays($today, -self::DAYS), Overview::addDays($today, -1)];
        $visits = [];
        $seconds = $this->seconds();
        try {
            foreach ($this->reports->forPeriod($idSite, 'day', $from . ',' . $to, '') as $key => $numbers) {
                // a label that decoding would change comes from an address encoded twice and is no campaign's spelling
                if ((int) $numbers['visits'] > 0 && Overview::reportKey((string) $key) === (string) $key) {
                    $visits[$key] = (int) $numbers['visits'];
                }
            }
        } catch (\Throwable $e) {
            StaticContainer::get(LoggerInterface::class)->warning('FeinwerkCampaignManager: counted campaigns not read: {message}', ['message' => $e->getMessage()]);
            $seconds = min($seconds, 60);
        }
        arsort($visits);
        $visits = array_slice($visits, 0, self::VALUES_MAX, true);
        try {
            if ($seconds > 0) {
                Cache::getLazyCache()->save(self::key($idSite, $today), $visits, $seconds);
            }
        } catch (\Throwable $e) {
            // nothing kept: the next request reads them again
        }
        return $visits;
    }

    private static function key(int $idSite, string $today): string
    {
        return 'FeinwerkCampaignManager_counted_' . $idSite . '_' . $today;
    }
}
