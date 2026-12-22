<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Campaign;

use Piwik\Plugins\FeinwerkCampaignManager\Link\LinkStatus;

/**
 * Where a campaign stands. Explicit dates win; without a start date the phase follows Matomo's numbers and the saved
 * links (rules in Phase::of).
 */
final class Phase
{
    public const PREPARING = 'preparing';
    public const RUNNING = 'running';
    public const ENDED = 'ended';
    public const ARCHIVED = 'archived';

    /** a link live for so many days without a recent visit no longer counts as just started */
    private const QUIET_DAYS = 30;

    /** display and sort order */
    public const ORDER = [self::RUNNING, self::PREPARING, self::ENDED, self::ARCHIVED];

    /**
     * 1. archived details: archived; 2. start after today: preparing; 3. end before today: ended; 4. start set:
     * running; 5. no start, visits in the last 30 days: running. No start and no recent visit: 6. an end still to
     * come: running with a live link in use or earlier visits, else preparing; 7. a planned link (isPlannedLink)
     * without a visit since its day: preparing; 8. details saved in the readable days, no link that went live and no visit in
     * these days: preparing; 9. everything else ended.
     *
     * @param array{startDate?: ?string, endDate?: ?string, archived?: bool, createdOn?: ?string}|null $details null when
     *        the campaign has none; createdOn: the website's day they were saved
     * @param string $today YYYY-MM-DD in the website's time zone
     * @param int $recentVisits visits Matomo counted in the last 30 days
     * @param array{draft?: int, live?: int, ended?: int, plannedOn?: ?string, inUse?: bool} $links active saved links per
     *        status, the day of the newest planned one (its first day of use, or without one the day it was saved), and
     *        whether a live one has reached that day
     * @param string|null $lastVisit the campaign's last day with a visit within the readable days (Overview::MAX_DAYS)
     */
    public static function of(?array $details, string $today, int $recentVisits, array $links = [], ?string $lastVisit = null): string
    {
        $end = null;
        if ($details !== null) {
            if (!empty($details['archived'])) {
                return self::ARCHIVED;
            }
            $start = $details['startDate'] ?? null;
            $end = $details['endDate'] ?? null;
            if ($start !== null && $start > $today) {
                return self::PREPARING;
            }
            if ($end !== null && $end < $today) {
                return self::ENDED;
            }
            if ($start !== null) {
                return self::RUNNING;
            }
        }
        if ($recentVisits > 0) {
            return self::RUNNING;
        }
        if ($end !== null) {
            return !empty($links['inUse']) || $lastVisit !== null ? self::RUNNING : self::PREPARING;
        }
        $plannedOn = $links['plannedOn'] ?? null;
        if ($plannedOn !== null && ($lastVisit === null || $lastVisit < $plannedOn)) {
            return self::PREPARING;
        }
        $wentLive = ($links['live'] ?? 0) + ($links['ended'] ?? 0) > 0;
        return !$wentLive && $lastVisit === null && self::isReadable($details['createdOn'] ?? null, $today)
            ? self::PREPARING
            : self::ENDED;
    }

    /** whether earlier visits decide the phase, so they are read only for these campaigns */
    public static function dependsOnLastVisit(?array $details, string $today, int $recentVisits, array $links): bool
    {
        return self::of($details, $today, $recentVisits, $links) !== self::of($details, $today, $recentVisits, $links, $today);
    }

    /**
     * Whether a link speaks for a campaign still in preparation: one whose first day is to come, a draft of the readable
     * days (of an older one nobody can tell whether it was in use before), or a link live for less than QUIET_DAYS days.
     *
     * @param string $day the link's first day of use, or without one the day it was saved
     */
    public static function isPlannedLink(string $status, string $day, ?string $liveSince, string $today): bool
    {
        if ($status === LinkStatus::ENDED) {
            return false;
        }
        if ($day > $today) {
            return true;
        }
        if ($status === LinkStatus::DRAFT) {
            return self::isReadable($day, $today);
        }
        return $liveSince !== null && $liveSince > Overview::addDays($today, -self::QUIET_DAYS);
    }

    private static function isReadable(?string $day, string $today): bool
    {
        return $day !== null && $day > Overview::addDays($today, -Overview::MAX_DAYS);
    }
}
