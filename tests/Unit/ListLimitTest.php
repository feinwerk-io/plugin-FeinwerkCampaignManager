<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\tests\Unit;

use PHPUnit\Framework\TestCase;

/**
 * Over HTTP Matomo sets filter_limit to its default (100) and cuts a plain list to it. So every call of the pages whose
 * method answers a list sends filter_limit: -1, and the docblock of every such method names filter_limit, for AI and
 * other API clients that meet the same cut. The page side is also checked in tests/browser/flow.js with an API that cuts.
 */
class ListLimitTest extends TestCase
{
    /** @return string[] API methods whose answer is a plain list */
    private static function listMethods(): array
    {
        $source = (string) file_get_contents(__DIR__ . '/../../API.php');
        $out = [];
        preg_match_all('~/\*\*(?:(?!\*/).)*?\*/\s*public function (\w+)\(~s', $source, $m, PREG_SET_ORDER);
        foreach ($m as $match) {
            if (preg_match('/@return list</', $match[0])) {
                $out[$match[1]] = $match[0];
            }
        }

        return $out;
    }

    public function test_theListMethodsAreFound(): void
    {
        $found = array_keys(self::listMethods());
        sort($found);
        $this->assertSame(['getCampaigns', 'getLinkResults', 'getPlatformCampaigns', 'getSuggestions', 'getTemplates'], $found);
    }

    public function test_everyListMethodNamesTheLimitInItsDocblock(): void
    {
        foreach (self::listMethods() as $method => $docblock) {
            $this->assertStringContainsString('filter_limit', $docblock, $method);
            $this->assertStringContainsString('-1', $docblock, $method);
        }
    }

    public function test_everyListCallOfThePagesAsksForAllRows(): void
    {
        $source = (string) file_get_contents(__DIR__ . '/../../vue/src/api.ts');
        $this->assertStringContainsString('const ALL_ROWS = { filter_limit: -1 };', $source);
        foreach (array_merge(array_map(static fn($m) => '${MODULE}.' . $m . '`', array_keys(self::listMethods())), ["'Goals.getGoals'"]) as $method) {
            $at = strpos($source, $method);
            $this->assertNotFalse($at, $method . ' is called by the pages');
            // the call around it: from its AjaxHelper.fetch to its options
            $from = (int) strrpos(substr($source, 0, $at), 'AjaxHelper.');
            $call = substr($source, $from, (int) strpos($source, 'QUIET', $at) - $from);
            $this->assertStringContainsString('...ALL_ROWS', $call, $method);
        }
    }

    /** the built files carry it too, not only the source */
    public function test_theBuiltFileAsksForAllRows(): void
    {
        $built = (string) file_get_contents(__DIR__ . '/../../vue/dist/FeinwerkCampaignManager.umd.min.js');
        $this->assertSame(1, preg_match('/filter_limit:\s*-1/', $built));
    }
}
