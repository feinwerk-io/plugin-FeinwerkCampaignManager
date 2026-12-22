<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Promo;

use Piwik\Common;
use Piwik\Config;
use Piwik\Container\StaticContainer;
use Piwik\Piwik;
use Piwik\Plugin\Manager as PluginManager;
use Piwik\Plugins\FeinwerkCampaignManager\ConnectorInstaller\ConnectorInstaller;
use Piwik\Site;
use Piwik\Translation\Translator;

/**
 * The Feinwerk promotion kit: the messages, their conditions and off switches, and the tip line under the plugin's own
 * report. The free placements (admin home banner, context boxes on Matomo's reports) are not part of this plugin.
 * Everything is shown only to users with admin access to at least one website and to super users, in Matomo's HTML interface only (not in Widgetize embeds, API
 * output, exports or email reports), never for a product that is already installed, and not at all when one of the off
 * switches says so (enabledBy()). Nothing is loaded from outside.
 *
 * Runs on PHP 7.4 and Matomo 5.0 to 6.x (the widest floor of the Feinwerk plugins).
 */
final class PromoLine
{
    public const PLUGIN = 'FeinwerkCampaignManager';
    /** days a dismissed message stays hidden in that browser (localStorage fwpromo:<id>:dismissed, javascripts/promo.js) */
    public const DISMISS_DAYS = 30;
    /** the Marketplace Connector: its config section and its UI setting switch promotions off for all Feinwerk plugins */
    public const CONNECTOR = 'FeinwerkMarketplaceConnector';
    private const CONNECTOR_SWITCH = '\\Piwik\\Plugins\\FeinwerkMarketplaceConnector\\Promotions';

    /** the message about the Feinwerk Campaigns platform */
    public const CAMPAIGNS_MESSAGE = 'campaigns';

    /**
     * message id => what it says and where it leads. product: technical name of an advertised plugin (shown only while
     * it is not installed), null for a website. urls: landing page per language, en is the fallback. placement: where a
     * free plugin of the kit shows it besides the tip line (not used here). ecommerce: only for websites with
     * ecommerce. paid: the advertised plugin is paid, so the message names its free trial where this Matomo can start one.
     */
    public const MESSAGES = [
        'campaigns' => [
            'title' => 'FeinwerkCampaignManager_PromoCampaignsTitle',
            'text' => 'FeinwerkCampaignManager_PromoCampaignsText',
            'link' => 'FeinwerkCampaignManager_PromoCampaignsLink',
            'urls' => ['de' => 'https://campaigns.feinwerk.io/de/matomo', 'en' => 'https://campaigns.feinwerk.io/en/matomo'],
            'product' => null,
            'placement' => 'campaigns',
            'ecommerce' => false,
        ],
        'hosting' => [
            'title' => 'FeinwerkCampaignManager_PromoHostingTitle',
            'text' => 'FeinwerkCampaignManager_PromoHostingText',
            'link' => 'FeinwerkCampaignManager_PromoHostingLink',
            'urls' => [
                'de' => 'https://feinwerk.io/de/kontakt?service=hosting',
                'en' => 'https://feinwerk.io/en/contact?service=hosting',
            ],
            'product' => null,
            'placement' => 'adminHome',
            'ecommerce' => false,
        ],
        'capi' => [
            'title' => 'FeinwerkCampaignManager_PromoCapiTitle',
            'text' => 'FeinwerkCampaignManager_PromoCapiText',
            'link' => 'FeinwerkCampaignManager_PromoCapiLink',
            'urls' => [
                'de' => 'https://plugins.feinwerk.io/de/plugins/FeinwerkConversionsApi',
                'en' => 'https://plugins.feinwerk.io/en/plugins/FeinwerkConversionsApi',
            ],
            'product' => 'FeinwerkConversionsApi',
            'paid' => true,
            'placement' => 'ecommerce',
            'ecommerce' => true,
        ],
        // the Feinwerk Marketplace Connector from the Matomo Marketplace: tip line only, about every second time
        // (choose()), its link depends on the user (connectorUrl()), so it has no fixed urls
        'connector' => [
            'title' => 'FeinwerkCampaignManager_PromoConnectorTitle',
            'text' => 'FeinwerkCampaignManager_PromoConnectorText',
            'link' => 'FeinwerkCampaignManager_PromoConnectorLink',
            // on a line too narrow for the full link
            'linkShort' => 'FeinwerkCampaignManager_PromoConnectorLinkShort',
            'urls' => [],
            'product' => 'FeinwerkMarketplaceConnector',
            'placement' => 'line',
            'ecommerce' => false,
        ],
        'sentinel' => [
            'title' => 'FeinwerkCampaignManager_PromoSentinelTitle',
            'text' => 'FeinwerkCampaignManager_PromoSentinelText',
            'link' => 'FeinwerkCampaignManager_PromoSentinelLink',
            'urls' => [
                'de' => 'https://plugins.feinwerk.io/de/plugins/FeinwerkSentinel',
                'en' => 'https://plugins.feinwerk.io/en/plugins/FeinwerkSentinel',
            ],
            'product' => 'FeinwerkSentinel',
            'placement' => 'goals',
            'ecommerce' => false,
        ],
    ];

    /**
     * Demo mode for Feinwerk's test instances: `promotions_demo = 1` in
     * [FeinwerkMarketplaceConnector] of config.ini.php, also without the connector. Every off switch still wins and the
     * audience stays admins and super users; demo only lifts the conditions (installed products, build floors) and
     * keeps a hidden notice away for the browser session instead of 30 days.
     */
    public const DEMO = 'promotions_demo';

    /** @var bool|null demo mode of this request */
    private static $demo = null;

    /** the message for the Feinwerk Marketplace Connector (shown about every second time while it is not installed) */
    public const CONNECTOR_MESSAGE = 'connector';

    /** the message the tip line prefers (paid plugins: campaigns); null = no preference, the messages rotate */
    public const PREFERRED = null;

    /**
     * true in paid plugins: when PREFERRED is not a candidate, no tip line at all. false in free plugins: the other
     * messages rotate then.
     */
    public const PREFERRED_ONLY = false;

    /**
     * The off switches, in this order: promotions = 0 in the plugin's own config
     * section, promotions = 0 in [FeinwerkMarketplaceConnector] (all Feinwerk plugins, read even without the
     * connector), then the connector's setting in Matomo's UI. A failing connector switch counts as on.
     *
     * @param array<string, mixed> $section the plugin's config section
     * @param array<string, mixed> $connectorSection [FeinwerkMarketplaceConnector] of config.ini.php
     * @param callable|null $connectorSwitch the connector's Promotions::areEnabled, null when there is none
     */
    public static function enabledBy(array $section, array $connectorSection = [], ?callable $connectorSwitch = null): bool
    {
        if (!self::switchOn($section) || !self::switchOn($connectorSection)) {
            return false;
        }
        if ($connectorSwitch === null) {
            return true;
        }
        try {
            return (bool) $connectorSwitch();
        } catch (\Throwable $e) {
            return true;
        }
    }

    /**
     * The demo switch, read like the connector's Promotions::demo(): 1, on, yes and true (any case, Matomo's INI reader
     * may also hand over PHP true or 1) are on, everything else is off.
     *
     * @param array<string, mixed> $connectorSection [FeinwerkMarketplaceConnector] of config.ini.php
     */
    public static function demoBy(array $connectorSection): bool
    {
        $value = $connectorSection[self::DEMO] ?? null;
        if ($value === true || $value === 1) {
            return true;
        }
        if (!is_string($value) && !is_int($value)) {
            return false;
        }

        return in_array(strtolower(trim((string) $value)), ['1', 'on', 'yes', 'true'], true);
    }

    /** Demo mode for this request, read once. Only asked behind enabled(): an off switch beats it. */
    public static function demo(): bool
    {
        if (self::$demo === null) {
            try {
                $connector = Config::getInstance()->{self::CONNECTOR};
                self::$demo = self::demoBy(is_array($connector) ? $connector : []);
            } catch (\Throwable $e) {
                self::$demo = false;
            }
        }

        return self::$demo;
    }

    /**
     * How long a hidden notice stays away: 30 days, in demo 0 (the kit's scripts then keep it away for the browser
     * session only, and older copies of them on the page only).
     */
    public static function dismissDays(bool $demo): int
    {
        return $demo ? 0 : self::DISMISS_DAYS;
    }

    /**
     * Whether this Matomo runs inside WordPress.
     */
    public static function isWordPressBy(bool $hasAbsPath, bool $hasMatomoAddPlugin): bool
    {
        return $hasAbsPath && $hasMatomoAddPlugin;
    }

    public static function isWordPress(): bool
    {
        return self::isWordPressBy(defined('ABSPATH'), function_exists('matomo_add_plugin'));
    }

    public static function enabled(): bool
    {
        $config = Config::getInstance();
        $own = $config->{self::PLUGIN};
        $connector = $config->{self::CONNECTOR};

        return self::enabledBy(is_array($own) ? $own : [], is_array($connector) ? $connector : [], self::connectorSwitch());
    }

    /**
     * The connector's setting "Show notes on other Feinwerk offers", when the connector is activated and has it (from
     * its release with Promotions::areEnabled); null otherwise.
     *
     * @param callable(): bool|null $isActivated whether the connector is activated (null: ask Matomo)
     */
    public static function connectorSwitch(string $class = self::CONNECTOR_SWITCH, ?callable $isActivated = null): ?callable
    {
        try {
            $isActivated = $isActivated ?? static function (): bool {
                return PluginManager::getInstance()->isPluginActivated(self::CONNECTOR);
            };
            // activated first: a deactivated connector's class is not even loaded
            if (!$isActivated() || !class_exists($class) || !method_exists($class, 'areEnabled')) {
                return null;
            }
            return static function () use ($class): bool {
                return (bool) $class::areEnabled();
            };
        } catch (\Throwable $e) {
            return null;
        }
    }

    /**
     * One config section's promotions switch. Matomo's INI reader turns off, no and false into PHP false; an empty
     * value counts as off as well, like the feedback switch.
     *
     * @param array<string, mixed> $section
     */
    private static function switchOn(array $section): bool
    {
        if (!array_key_exists('promotions', $section)) {
            return true;
        }
        $value = $section['promotions'];

        return $value !== false && $value !== null
            && !in_array(strtolower(trim((string) $value)), ['0', '', 'off', 'no', 'false'], true);
    }

    /** Only admins of at least one website and super users, never anonymous users. */
    public static function visibleTo(bool $isAnonymous, bool $hasSomeAdminAccess): bool
    {
        return !$isAnonymous && $hasSomeAdminAccess;
    }

    /** A report embedded with Widgetize (module=Widgetize or disableLink=1) is seen by the customer's own viewers. */
    public static function isEmbedded(string $module, int $disableLink): bool
    {
        return $module === 'Widgetize' || $disableLink === 1;
    }

    /**
     * Messages whose condition holds: the advertised product is not installed, and a message for ecommerce only on a
     * website with ecommerce.
     *
     * @param callable(string): bool $isInstalled
     * @return string[] message ids in the order of MESSAGES
     */
    public static function candidates(
        callable $isInstalled,
        bool $isEcommerceSite = false,
        bool $demo = false,
        bool $wordpress = false
    ): array {
        // Matomo for WordPress: the connector can neither install nor update
        // there yet, so no connector message, in demo too
        $skip = $wordpress ? [self::CONNECTOR_MESSAGE] : [];
        if ($demo) {
            // demo: the whole rotation, whatever is installed or tracked
            return array_values(array_diff(array_keys(self::MESSAGES), $skip));
        }
        $ids = [];
        foreach (self::MESSAGES as $id => $message) {
            if (in_array($id, $skip, true)) {
                continue;
            }
            if (!empty($message['ecommerce']) && !$isEcommerceSite) {
                continue;
            }
            if ($message['product'] === null || !$isInstalled($message['product'])) {
                $ids[] = $id;
            }
        }

        return $ids;
    }

    /**
     * The preferred message when there is one and it is a candidate, otherwise one per day in turn; null when none is
     * left, and null when the preferred message is not a candidate and only it may show (paid plugins). Pure.
     *
     * @param string[] $candidates
     * @param string|null $preferred     the plugin's preferred message (default PREFERRED)
     * @param bool        $preferredOnly no other message instead of it (default PREFERRED_ONLY)
     */
    public static function choose(
        array $candidates,
        int $day,
        ?string $preferred = self::PREFERRED,
        bool $preferredOnly = self::PREFERRED_ONLY
    ): ?string {
        if ($candidates === []) {
            return null;
        }
        if ($preferred !== null) {
            if (in_array($preferred, $candidates, true)) {
                return $preferred;
            }
            if ($preferredOnly) {
                return null;
            }
        }
        // the connector message about every second time, the others in turn on the other days
        if (in_array(self::CONNECTOR_MESSAGE, $candidates, true)) {
            $others = array_values(array_diff($candidates, [self::CONNECTOR_MESSAGE]));
            if ($day % 2 === 0 || $others === []) {
                return self::CONNECTOR_MESSAGE;
            }

            return $others[intdiv($day, 2) % count($others)];
        }

        return array_values($candidates)[$day % count($candidates)];
    }

    /**
     * Where the connector message leads (checked on Matomo 5.14.2 and 6.0.0-rc1):
     * - a super user whose Matomo may install from its Marketplace: the connector's page there, inside Matomo (no
     *   campaign parameters; the popover hash works from Matomo 5.0 to 6);
     * - an admin: the connector's page on plugins.matomo.org, with a note that the super user can install it.
     * A super user without a usable Marketplace gets no connector message at all (lineFor()).
     *
     * @return array{0: string, 1: bool} url, external
     */
    public static function connectorUrl(bool $isSuperUser, bool $marketplaceUsable, bool $installerOffered = false): array
    {
        // where this plugin's installer page is offered, the tip leads there
        if ($isSuperUser && $installerOffered) {
            return [ConnectorInstaller::PAGE_URL, false];
        }
        if ($isSuperUser && $marketplaceUsable) {
            return ['index.php?module=Marketplace&action=overview#?popover=browsePluginDetail%243AFeinwerkMarketplaceConnector', false];
        }
        return ['https://plugins.matomo.org/FeinwerkMarketplaceConnector?mtm_campaign=plugin-promo&mtm_source=' . self::PLUGIN
            . '&mtm_content=' . self::CONNECTOR_MESSAGE, true];
    }

    /**
     * Whether this Matomo lets a super user install from its Marketplace: Marketplace on, internet
     * features on, plugin administration on and automatic updates possible (all four exist at Matomo 5.0). False on any
     * doubt.
     */
    public static function marketplaceUsable(): bool
    {
        try {
            return self::marketplaceUsableBy([
                'marketplace' => class_exists('Piwik\\Plugins\\Marketplace\\Marketplace')
                    && \Piwik\Plugins\Marketplace\Marketplace::isMarketplaceEnabled(),
                'internet' => \Piwik\SettingsPiwik::isInternetEnabled(),
                'pluginsAdmin' => \Piwik\Plugins\CorePluginsAdmin\CorePluginsAdmin::isPluginsAdminEnabled(),
                'autoUpdate' => \Piwik\SettingsPiwik::isAutoUpdatePossible(),
            ]);
        } catch (\Throwable $e) {
            return false;
        }
    }

    /**
     * Matomo's own rule for its one-click Install button (else it offers a ZIP download): Marketplace, internet
     * features, plugin administration and automatic updates possible (`SettingsPiwik::isAutoUpdatePossible()`: not
     * `enable_auto_update = 0`, not `multi_server_environment`). The same four as ConnectorInstaller::decide(). Pure.
     *
     * @param array{marketplace: bool, internet: bool, pluginsAdmin: bool, autoUpdate: bool} $switches
     */
    public static function marketplaceUsableBy(array $switches): bool
    {
        return $switches['marketplace'] && $switches['internet'] && $switches['pluginsAdmin'] && $switches['autoUpdate'];
    }

    /** Landing page in the user's language (German or English) with the campaign parameters for Feinwerk's Matomo. */
    public static function url(string $id, string $language): string
    {
        $urls = self::MESSAGES[$id]['urls'];
        $base = $urls[$language === 'de' ? 'de' : 'en'] ?? $urls['en'];

        return $base . (strpos($base, '?') !== false ? '&' : '?')
            . 'mtm_campaign=plugin-promo&mtm_source=' . self::PLUGIN . '&mtm_content=' . rawurlencode($id);
    }

    /**
     * Variables of templates/_promo.twig and templates/_promoBox.twig. Pure.
     *
     * @param callable(string): string $translate
     * @param array{superUser: bool, marketplace: bool}|null $user for the connector message: is the user a super user,
     *                                                         may this Matomo install from its Marketplace (null: neither)
     * @param array{trialDays: string, price: string, installUrl: string}|null $offer for a message on a paid plugin: its free
     *                                                         trial (offerFor()); null or no days: the message as it is
     * @return array{id: string, placement: string, title: string, text: string, link: string, linkShort: string, url: string, external: bool, note: string, trialDays: string, price: string, dismissDays: int, demo: bool}
     */
    public static function variables(
        string $id,
        string $language,
        callable $translate,
        string $placement = 'line',
        bool $demo = false,
        ?array $user = null,
        ?array $offer = null
    ): array {
        if (!isset(self::MESSAGES[$id])) {
            throw new \InvalidArgumentException('message');
        }
        $message = self::MESSAGES[$id];
        $url = $id === self::CONNECTOR_MESSAGE ? null : self::url($id, $language);
        $external = true;
        $note = '';
        if ($url === null) {
            $superUser = (bool) ($user['superUser'] ?? false);
            [$url, $external] = self::connectorUrl(
                $superUser,
                (bool) ($user['marketplace'] ?? false),
                (bool) ($user['installer'] ?? false)
            );
            // an admin cannot install plugins: who can
            $note = $superUser ? '' : (string) $translate('FeinwerkCampaignManager_PremiumAskSuperUser');
        }
        $trialDays = (string) ($offer['trialDays'] ?? '');
        if ($trialDays !== '' && ($offer['installUrl'] ?? '') !== '') {
            // a super user starts the trial in the connector's window of the plugin
            [$url, $external] = [(string) $offer['installUrl'], false];
        }

        return [
            'id' => $id,
            'placement' => $placement,
            'title' => $translate($message['title']),
            'text' => $translate($message['text']),
            'link' => $translate($message['link']),
            'linkShort' => isset($message['linkShort']) ? (string) $translate($message['linkShort']) : '',
            'url' => $url,
            'external' => $external,
            'note' => $note,
            'trialDays' => $trialDays,
            'price' => $trialDays === '' ? '' : (string) ($offer['price'] ?? ''),
            'dismissDays' => self::dismissDays($demo),
            'demo' => $demo,
        ];
    }

    /**
     * The free trial of the paid plugin a message advertises, null for every other message.
     *
     * @param callable(string): array{trialDays: string, price: string, installUrl: string} $offer default: TrialOffer::of()
     * @return array{trialDays: string, price: string, installUrl: string}|null
     */
    public static function offerFor(string $id, ?callable $offer = null): ?array
    {
        $message = self::MESSAGES[$id] ?? [];
        if (!($message['paid'] ?? false)) {
            return null;
        }

        return $offer !== null ? $offer((string) $message['product']) : TrialOffer::of((string) $message['product']);
    }

    /** Whether the current user may see promotions at all: switches on, admin of a website or super user. */
    public static function shownToCurrentUser(): bool
    {
        return self::enabled() && self::visibleTo(Piwik::isUserIsAnonymous(), Piwik::isUserHasSomeAdminAccess());
    }

    /** Whether a plugin is installed (the advertised product of a message). */
    public static function isInstalled(string $plugin): bool
    {
        return PluginManager::getInstance()->isPluginInstalled($plugin);
    }

    public static function language(): string
    {
        return (string) StaticContainer::get(Translator::class)->getCurrentLanguage();
    }

    /** The line for the current user and website, null when nothing is shown. */
    public static function current(int $idSite): ?array
    {
        if (!self::shownToCurrentUser()) {
            return null;
        }
        $superUser = Piwik::hasUserSuperUserAccess();

        return self::lineFor(
            [
                'day' => intdiv(time(), 86400),
                'ecommerce' => $idSite > 0 && Site::isEcommerceEnabledFor($idSite),
                'demo' => self::demo(),
                'wordpress' => self::isWordPress(),
                'superUser' => $superUser,
                'marketplace' => $superUser && self::marketplaceUsable(),
                'installer' => $superUser
                    && ConnectorInstaller::decide(ConnectorInstaller::environment()) !== ConnectorInstaller::HIDDEN,
                // once connected, whatever the connection's state now (expired, lost, removed)
                'connected' => (new \Piwik\Plugins\FeinwerkCampaignManager\Platform\Store())->connectedOnce(),
            ],
            [self::class, 'isInstalled'],
            [Piwik::class, 'translate'],
            self::language()
        );
    }

    /**
     * The tip line for one user and website, null when none is left. Pure, so current()'s decisions are tested:
     * - Matomo for WordPress: no connector message;
     * - a super user whose Matomo cannot install from its Marketplace gets no connector message either;
     * - an admin gets the note who can install it;
     * - the tip on a paid plugin names its free trial (offerFor(); `offer` is a test seam).
     *
     * @param array{day: int, ecommerce: bool, demo: bool, wordpress: bool, superUser: bool, marketplace: bool} $env
     * @param callable(string): bool $isInstalled
     * @param callable $translate like Piwik::translate(string $key, array $args = [])
     */
    public static function lineFor(array $env, callable $isInstalled, callable $translate, string $language): ?array
    {
        $candidates = self::candidates($isInstalled, $env['ecommerce'], $env['demo'], $env['wordpress']);
        // Campaign Manager's own change to the kit: once this Matomo has been connected to the
        // Feinwerk Campaigns platform, no line advertises the platform
        if (!empty($env['connected'])) {
            $candidates = array_values(array_diff($candidates, [self::CAMPAIGNS_MESSAGE]));
        }
        if ($env['superUser'] && !$env['marketplace']) {
            $candidates = array_values(array_diff($candidates, [self::CONNECTOR_MESSAGE]));
        }
        $id = self::choose($candidates, $env['day']);
        if ($id === null) {
            return null;
        }
        $user = $id === self::CONNECTOR_MESSAGE
            ? ['superUser' => $env['superUser'], 'marketplace' => $env['marketplace'], 'installer' => $env['installer'] ?? false]
            : null;

        return self::variables($id, $language, $translate, 'line', $env['demo'], $user, self::offerFor($id, $env['offer'] ?? null));
    }
}
