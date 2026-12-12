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
 * A button is recognisable as one: the primary action filled, every other one with a border
 * (btn btn-outline); btn-flat shows only capital letters.
 */
class ButtonsTest extends TestCase
{
    public function test_noActionIsAFlatButton(): void
    {
        $root = __DIR__ . '/../../';
        $files = array_merge(
            glob($root . 'vue/src/*.{vue,ts}', GLOB_BRACE) ?: [],
            glob($root . 'templates/*.twig') ?: [],
            glob($root . 'javascripts/*.js') ?: [],
            glob($root . 'vue/dist/*.umd.min.js') ?: []
        );
        $this->assertGreaterThan(20, count($files));
        $found = [];
        foreach ($files as $file) {
            if (strpos((string) file_get_contents($file), 'btn-flat') !== false) {
                $found[] = basename($file);
            }
        }
        $this->assertSame([], $found);
    }
}
