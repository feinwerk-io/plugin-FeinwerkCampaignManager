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
 * Invalid input to the API: HTTP 400. Not core's BadRequestException: on Matomo 5.0.0 its constructor drops the code,
 * so the status would stay 200 there. HttpCodeException exists from 5.0.0.
 */
final class InvalidInputException extends \Exception implements HttpCodeException
{
    use StatusForCaller;

    public function __construct(string $message)
    {
        parent::__construct($message, self::statusFor(400));
    }
}
