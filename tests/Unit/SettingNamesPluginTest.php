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
 * Website settings name their plugin (house rule, Peter 2026-11-27): Matomo lists every plugin's website settings
 * without a heading, so each help text starts with the plugin name, untranslated, in every language.
 */
class SettingNamesPluginTest extends TestCase
{
    public function test_theWebsiteSettingsHelpStartsWithThePluginName(): void
    {
        $source = (string) file_get_contents(__DIR__ . '/../../MeasurableSettings.php');
        preg_match_all("/description = Piwik::translate\\('FeinwerkCampaignManager_(\\w+)'\\)/", $source, $m);
        $this->assertNotEmpty($m[1], 'the website settings have help texts');
        foreach (glob(__DIR__ . '/../../lang/*.json') as $file) {
            $texts = json_decode((string) file_get_contents($file), true)['FeinwerkCampaignManager'];
            foreach ($m[1] as $key) {
                $this->assertStringStartsWith('Feinwerk Campaign Manager', $texts[$key], basename($file) . ' ' . $key);
            }
        }
    }
}
