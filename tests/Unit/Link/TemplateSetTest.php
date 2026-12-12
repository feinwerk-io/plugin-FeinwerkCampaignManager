<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\tests\Unit\Link;

use PHPUnit\Framework\TestCase;
use Piwik\Plugins\FeinwerkCampaignManager\Link\TemplateError;
use Piwik\Plugins\FeinwerkCampaignManager\Link\Templates;
use Piwik\Plugins\FeinwerkCampaignManager\Link\TemplateSet;

/**
 * @group FeinwerkCampaignManager
 */
class TemplateSetTest extends TestCase
{
    private function tile(TemplateSet $set, string $key): array
    {
        foreach ($set->tiles() as $tile) {
            if ($tile['key'] === $key) {
                return $tile;
            }
        }
        $this->fail("no tile $key");
    }

    private function assertError(callable $call, string $param, string $code): TemplateError
    {
        try {
            $call();
        } catch (TemplateError $e) {
            $this->assertSame([$param, $code], [$e->param, $e->errorCode], $e->getMessage());
            return $e;
        }
        $this->fail("no TemplateError $param $code");
    }

    public function test_without_stored_settings_the_shipped_templates_apply_and_nothing_is_stored(): void
    {
        $set = TemplateSet::fromStored(null);
        $this->assertSame(array_column(Templates::defaults(), 'key'), array_column($set->tiles(), 'key'));
        $paid = $this->tile($set, 'paid_social');
        $this->assertSame(['', '', 'paid_social', false, true, false], [$paid['label'], $paid['source'], $paid['medium'], $paid['hidden'], $paid['builtIn'], $paid['changed']]);
        $this->assertSame(['facebook', 'instagram', 'linkedin', 'tiktok'], $paid['sources']);
        $this->assertNull($set->toStored());
    }

    public function test_editing_a_shipped_template_keeps_its_key_and_marks_it_changed(): void
    {
        $set = TemplateSet::fromStored(null);
        $set->update('paid_social', 'Bezahlt', ' paid ', null, ['meta', ' linkedin ', 'META', ''], null);
        $paid = $this->tile($set, 'paid_social');
        $this->assertSame(['Bezahlt', 'paid', '', true], [$paid['label'], $paid['medium'], $paid['source'], $paid['changed']]);
        $this->assertSame(['meta', 'linkedin'], $paid['sources']);

        $again = TemplateSet::fromStored(json_decode(json_encode($set->toStored()), true));
        $this->assertSame($set->tiles(), $again->tiles());
    }

    public function test_null_keeps_a_value_and_an_empty_label_brings_the_shipped_one_back(): void
    {
        $set = TemplateSet::fromStored(null);
        $set->update('newsletter', 'Mailing', null, null, null, null);
        $set->update('newsletter', '', null, null, null, null);
        $this->assertSame('', $this->tile($set, 'newsletter')['label']);
        $this->assertFalse($this->tile($set, 'newsletter')['changed']);
        $this->assertNull($set->toStored());
    }

    public function test_own_templates_get_keys_that_are_never_reused(): void
    {
        $set = TemplateSet::fromStored(null);
        $first = $set->add('Podcast', 'audio', 'spotify', []);
        $second = $set->add('Messe', 'event', 'messe-koeln', []);
        $this->assertSame(['own1', 'own2'], [$first, $second]);
        $set->delete('own2');
        $this->assertSame('own3', $set->add('Radio', 'audio', 'radio', []));
        $own = $this->tile($set, 'own1');
        $this->assertSame(['Podcast', 'spotify', 'audio', false, false], [$own['label'], $own['source'], $own['medium'], $own['builtIn'], $own['changed']]);
        $this->assertSame(['own1', 'own3'], array_slice(array_column($set->tiles(), 'key'), -2));
    }

    public function test_own_keys_are_not_reused_after_the_set_returns_to_the_shipped_one(): void
    {
        $set = TemplateSet::fromStored(null);
        $set->add('Podcast', 'audio', '', []);
        $set->delete('own1');
        $stored = $set->toStored();
        $this->assertNotNull($stored, 'the counter is kept');
        $again = TemplateSet::fromStored(json_decode(json_encode($stored), true));
        $this->assertSame('own2', $again->add('Radio', 'radio', '', []));

        $reset = TemplateSet::shippedKeepingKeys($again);
        $this->assertSame(array_column(Templates::defaults(), 'key'), array_column($reset->tiles(), 'key'));
        $this->assertSame('own3', $reset->add('Messe', 'event-fair', '', []));
    }

    public function test_only_what_differs_is_stored_so_later_shipped_values_still_arrive(): void
    {
        $set = TemplateSet::fromStored(null);
        $set->update('paid_social', null, 'paid', null, null, null);
        $set->add('Podcast', 'audio', '', []);
        $stored = $set->toStored();
        $this->assertSame(['paid_social', 'own1'], array_column($stored['tiles'], 'key'));

        $reset = TemplateSet::shippedKeepingKeys($set)->toStored();
        $this->assertSame([], $reset['tiles'], 'after a reset only the counter is kept');
        $this->assertSame(2, $reset['next']);
    }

    public function test_a_stored_suggestion_with_a_comma_is_split_not_the_template_dropped(): void
    {
        $set = TemplateSet::fromStored(['v' => 1, 'next' => 2, 'tiles' => [
            ['key' => 'own1', 'label' => 'Podcast', 'source' => '', 'medium' => 'audio', 'sources' => ['spotify, apple'], 'hidden' => false],
            ['key' => 'event', 'label' => '', 'source' => '', 'medium' => 'event', 'sources' => ['messe, kongress'], 'hidden' => true],
        ]]);
        $this->assertSame(['spotify', 'apple'], $this->tile($set, 'own1')['sources']);
        $this->assertSame([['messe', 'kongress'], true], [$this->tile($set, 'event')['sources'], $this->tile($set, 'event')['hidden']]);
    }

    public function test_hiding_and_showing(): void
    {
        $set = TemplateSet::fromStored(null);
        $set->update('event', null, null, null, null, true);
        $this->assertTrue($this->tile($set, 'event')['hidden']);
        $this->assertNotContains('event', array_column($set->tiles(false), 'key'));
        $this->assertNotNull($set->toStored());
        $set->update('event', null, null, null, null, false);
        $this->assertNull($set->toStored());
    }

    public function test_required_values_and_limits(): void
    {
        $set = TemplateSet::fromStored(null);
        $this->assertError(fn() => $set->add('', 'audio', '', []), 'label', 'required');
        $this->assertError(fn() => $set->add('Podcast', '  ', '', []), 'medium', 'required');
        $this->assertError(fn() => $set->add(str_repeat('x', 41), 'audio', '', []), 'label', 'too_long');
        $this->assertError(fn() => $set->add('Podcast', str_repeat('m', 101), '', []), 'medium', 'too_long');
        $this->assertError(fn() => $set->add('Podcast', 'audio', str_repeat('s', 101), []), 'source', 'too_long');
        $this->assertError(fn() => $set->add('Podcast', 'audio', '', [str_repeat('s', 101)]), 'sources', 'too_long');
        $many = array_map(fn($i) => 's' . $i, range(1, 13));
        $this->assertError(fn() => $set->add('Podcast', 'audio', '', $many), 'sources', 'too_many');
        $this->assertError(fn() => $set->update('newsletter', null, '', null, null, null), 'medium', 'required');
        $this->assertError(fn() => $set->add('Podcast', 'audio', '', ['spotify, apple']), 'sources', 'comma');
        $this->assertSame(12, count(array_slice($many, 0, 12)));
        $set->add('Podcast', 'audio', '', array_slice($many, 0, 12));
    }

    public function test_at_most_twelve_own_templates(): void
    {
        $set = TemplateSet::fromStored(null);
        for ($i = 1; $i <= TemplateSet::MAX_OWN; $i++) {
            $set->add('Own ' . $i, 'own-' . $i, '', []);
        }
        $this->assertError(fn() => $set->add('One more', 'one-more', '', []), 'label', 'too_many');
    }

    public function test_two_visible_templates_never_set_the_same_source_and_medium(): void
    {
        $set = TemplateSet::fromStored(null);
        $e = $this->assertError(fn() => $set->add('Mail', 'Email', 'Newsletter', []), 'medium', 'same_values');
        $this->assertSame('newsletter', $e->details['key']);
        $this->assertError(fn() => $set->update('display', null, 'social', null, null, null), 'medium', 'same_values');
        // once the other one is hidden, the values are free
        $set->update('social', null, null, null, null, true);
        $set->update('display', null, 'social', null, null, null);
        // and it cannot come back while another one uses them
        $this->assertError(fn() => $set->update('social', null, null, null, null, false), 'hidden', 'same_values');
    }

    public function test_shipped_templates_are_hidden_not_deleted_and_unknown_keys_are_refused(): void
    {
        $set = TemplateSet::fromStored(null);
        $this->assertError(fn() => $set->delete('newsletter'), 'key', 'built_in');
        $this->assertError(fn() => $set->delete('own9'), 'key', 'not_found');
        $this->assertError(fn() => $set->update('nope', 'x', null, null, null, null), 'key', 'not_found');
    }

    public function test_a_stored_set_that_is_damaged_or_old_falls_back_safely(): void
    {
        $this->assertSame(array_column(Templates::defaults(), 'key'), array_column(TemplateSet::fromStored(['tiles' => 'x'])->tiles(), 'key'));
        // a shipped template missing from the stored list comes back; an unknown key that is not an own one is dropped
        $set = TemplateSet::fromStored(['v' => 1, 'next' => 2, 'tiles' => [
            ['key' => 'own1', 'label' => 'Podcast', 'source' => '', 'medium' => 'audio', 'sources' => ['spotify', 7], 'hidden' => false],
            ['key' => 'retired', 'label' => 'Old', 'source' => '', 'medium' => 'old', 'sources' => [], 'hidden' => false],
            ['key' => 'newsletter', 'label' => '', 'source' => 'newsletter', 'medium' => 'mail', 'sources' => [], 'hidden' => true],
        ]]);
        $keys = array_column($set->tiles(), 'key');
        $this->assertSame(array_column(Templates::defaults(), 'key'), array_slice($keys, 0, 8));
        $this->assertSame('own1', $keys[8]);
        $this->assertCount(9, $keys);
        $this->assertSame(['spotify', '7'], $this->tile($set, 'own1')['sources']);
        $this->assertSame(['mail', true], [$this->tile($set, 'newsletter')['medium'], $this->tile($set, 'newsletter')['hidden']]);
        $this->assertSame('own2', $set->add('Radio', 'radio', '', []));
    }

    public function test_reset_is_the_empty_store(): void
    {
        $set = TemplateSet::fromStored(null);
        $set->add('Podcast', 'audio', '', []);
        $this->assertNull(TemplateSet::fromStored(null)->toStored());
        $this->assertNotNull($set->toStored());
    }
}
