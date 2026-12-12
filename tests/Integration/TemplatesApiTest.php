<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\tests\Integration;

use Piwik\NoAccessException;
use Piwik\Option;
use Piwik\Plugins\FeinwerkCampaignManager\API;
use Piwik\Plugins\FeinwerkCampaignManager\FeinwerkCampaignManager;
use Piwik\Plugins\FeinwerkCampaignManager\Http\InvalidInputException;
use Piwik\Plugins\FeinwerkCampaignManager\Http\NotFoundException;
use Piwik\Plugins\FeinwerkCampaignManager\Model\TemplateStore;
use Piwik\Tests\Framework\Fixture;
use Piwik\Tests\Framework\Mock\FakeAccess;
use Piwik\Tests\Framework\TestCase\IntegrationTestCase;

/**
 * The builder templates per website: read by viewers, changed by the website's admins, kept per website, gone with the
 * website.
 *
 * @group FeinwerkCampaignManager
 */
class TemplatesApiTest extends IntegrationTestCase
{
    public function provideContainerConfig()
    {
        return ['Piwik\\Access' => new FakeAccess()];
    }

    public function setUp(): void
    {
        parent::setUp();
        Fixture::loadAllTranslations();
        FakeAccess::$superUser = true;
        Fixture::createWebsite('2026-01-01 00:00:00', 1, 'Shop', 'https://example.com');
        Fixture::createWebsite('2026-01-01 00:00:00', 1, 'Blog', 'https://blog.example.com');
        FakeAccess::clearAccess(false, [1], [1, 2], 'siteadmin');
    }

    public function tearDown(): void
    {
        Fixture::resetTranslations();
        parent::tearDown();
    }

    private static function byKey(array $templates): array
    {
        return array_column($templates, null, 'key');
    }

    public function test_the_shipped_templates_answer_with_their_names_and_flags(): void
    {
        $templates = API::getInstance()->getTemplates(1);
        $this->assertSame(['newsletter', 'social', 'paid_social', 'paid_search', 'display', 'partner', 'print', 'event'], array_column($templates, 'key'));
        $paid = self::byKey($templates)['paid_social'];
        $this->assertSame(['Paid social media', '', 'paid_social', true, false, false], [$paid['label'], $paid['source'], $paid['medium'], $paid['builtIn'], $paid['hidden'], $paid['changed']]);
    }

    public function test_an_admin_changes_adds_hides_deletes_and_resets_per_website(): void
    {
        $api = API::getInstance();
        $api->updateTemplate(1, 'paid_social', null, 'paid', null, 'meta, linkedin');
        $added = $api->addTemplate(1, 'Podcast', 'audio', 'spotify', ['spotify', 'apple']);
        $this->assertSame('own1', $added['key']);
        $hidden = $api->updateTemplate(1, 'event', null, null, null, null, '1');
        $this->assertTrue(self::byKey($hidden['templates'])['event']['hidden']);

        $shown = self::byKey($api->getTemplates(1));
        $this->assertSame(['paid', ['meta', 'linkedin'], true], [$shown['paid_social']['medium'], $shown['paid_social']['sources'], $shown['paid_social']['changed']]);
        $this->assertSame(['Podcast', 'spotify', 'audio', ['spotify', 'apple'], false], [$shown['own1']['label'], $shown['own1']['source'], $shown['own1']['medium'], $shown['own1']['sources'], $shown['own1']['builtIn']]);
        $this->assertArrayNotHasKey('event', $shown);
        $this->assertArrayHasKey('event', self::byKey($api->getTemplates(1, 1)));

        // the other website keeps the shipped set
        $this->assertSame('paid_social', self::byKey($api->getTemplates(2))['paid_social']['medium']);

        $left = $api->deleteTemplate(1, 'own1');
        $this->assertArrayNotHasKey('own1', self::byKey($left['templates']));
        $reset = $api->resetTemplates(1);
        $this->assertSame('paid_social', self::byKey($reset['templates'])['paid_social']['medium']);
        $this->assertSame(array_column($api->getTemplates(2, 1), 'key'), array_column($reset['templates'], 'key'));
        // only the counter of own keys stays, so own1 is never handed out again
        $kept = json_decode((string) Option::get(TemplateStore::PREFIX . 1), true);
        $this->assertSame([2, []], [$kept['next'], $kept['tiles']]);
    }

    public function test_a_viewer_reads_but_cannot_change(): void
    {
        $this->assertCount(8, API::getInstance()->getTemplates(2));
        foreach ([
            fn() => API::getInstance()->addTemplate(2, 'Podcast', 'audio'),
            fn() => API::getInstance()->updateTemplate(2, 'newsletter', 'Mail'),
            fn() => API::getInstance()->deleteTemplate(2, 'own1'),
            fn() => API::getInstance()->resetTemplates(2),
        ] as $call) {
            try {
                $call();
                $this->fail('no access expected');
            } catch (NoAccessException $e) {
                $this->assertNotEmpty($e->getMessage());
            }
        }
    }

    public function test_bad_input_answers_400_naming_the_parameter_and_unknown_keys_404(): void
    {
        $api = API::getInstance();
        $cases = [
            ['medium', fn() => $api->addTemplate(1, 'Podcast', '')],
            ['label', fn() => $api->addTemplate(1, '', 'audio')],
            ['medium', fn() => $api->addTemplate(1, 'Mail', 'email', 'newsletter')],
            ['hidden', fn() => $api->updateTemplate(1, 'event', null, null, null, null, 'maybe')],
            ['includeHidden', fn() => $api->getTemplates(1, 'all')],
            ['key', fn() => $api->deleteTemplate(1, 'newsletter')],
            ['source', fn() => $api->updateTemplate(1, 'event', null, null, ['x'])],
            ['label', fn() => $api->addTemplate(1, ['x'], 'audio')],
            ['key', fn() => $api->updateTemplate(1, '', 'x')],
            ['key', fn() => $api->deleteTemplate(1, ' ')],
        ];
        foreach ($cases as [$param, $call]) {
            try {
                $call();
                $this->fail("400 expected for $param");
            } catch (InvalidInputException $e) {
                $this->assertSame(400, $e->getCode(), $param);
                $this->assertStringContainsString($param, $e->getMessage());
            }
        }
        try {
            $api->updateTemplate(1, 'nope', 'x');
            $this->fail('404 expected');
        } catch (NotFoundException $e) {
            $this->assertSame(404, $e->getCode());
            $this->assertStringContainsString("'nope'", $e->getMessage());
        }
    }

    public function test_a_deleted_or_reset_own_key_is_never_handed_out_again(): void
    {
        $api = API::getInstance();
        $this->assertSame('own1', $api->addTemplate(1, 'Podcast', 'audio')['key']);
        $api->deleteTemplate(1, 'own1');
        $this->assertSame('own2', $api->addTemplate(1, 'Radio', 'radio')['key']);
        $api->resetTemplates(1);
        $this->assertSame('own3', $api->addTemplate(1, 'Messe', 'event-fair')['key']);
    }

    public function test_the_templates_go_with_their_website(): void
    {
        API::getInstance()->addTemplate(1, 'Podcast', 'audio');
        $this->assertNotFalse(Option::get(TemplateStore::PREFIX . 1));
        (new FeinwerkCampaignManager())->onSiteDeleted(1);
        $this->assertFalse(Option::get(TemplateStore::PREFIX . 1));
    }
}
