<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Http;

use Piwik\Http\HttpCodeException;

/**
 * An id that does not exist on this website (a saved link): HTTP 404. Core's ThingNotFoundException exists only from
 * Matomo 5.14.
 */
final class NotFoundException extends \Exception implements HttpCodeException
{
    use StatusForCaller;

    public function __construct(string $message)
    {
        parent::__construct($message, self::statusFor(404));
    }
}
