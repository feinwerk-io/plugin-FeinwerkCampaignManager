<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Link;

/**
 * The builder's channel templates of one website: the shipped ones (Templates::defaults), as the website's admins
 * changed, hid or renamed them, followed by the website's own templates. Shipped keys never change; own templates get
 * the keys own1, own2 and so on, never reused. Stored only while something differs from the shipped set.
 */
final class TemplateSet
{
    public const MAX_OWN = 12;
    public const MAX_SUGGESTIONS = 12;
    public const MAX_LABEL = 40;
    public const MAX_VALUE = 100;

    private const OWN = 'own';

    /** @var list<array{key: string, label: string, source: string, medium: string, sources: list<string>, hidden: bool}> */
    private array $tiles;

    private int $next;

    /**
     * @param list<array{key: string, label: string, source: string, medium: string, sources: list<string>, hidden: bool}> $tiles
     */
    private function __construct(array $tiles, int $next)
    {
        $this->tiles = $tiles;
        $this->next = $next;
    }

    /**
     * @param mixed $stored the decoded option, null when there is none; anything unreadable gives the shipped set
     */
    public static function fromStored($stored): self
    {
        $own = [];
        $changed = [];
        $next = 1;
        if (is_array($stored) && isset($stored['tiles']) && is_array($stored['tiles'])) {
            $next = max(1, (int) ($stored['next'] ?? 1));
            foreach ($stored['tiles'] as $tile) {
                if (!is_array($tile) || !isset($tile['key']) || !is_string($tile['key'])) {
                    continue;
                }
                $clean = self::cleanStored($tile);
                if ($clean === null) {
                    continue;
                }
                if (self::isOwnKey($clean['key'])) {
                    $own[] = $clean;
                    $next = max($next, (int) substr($clean['key'], strlen(self::OWN)) + 1);
                } else {
                    $changed[$clean['key']] = $clean;
                }
            }
        }
        $tiles = [];
        foreach (self::shipped() as $key => $shipped) {
            $tiles[] = $changed[$key] ?? $shipped;
        }
        return new self(array_merge($tiles, $own), $next);
    }

    /**
     * The shipped templates again, keeping the counter of own keys: a key once handed out is never handed out again,
     * so a client that still holds it cannot change a newer template by mistake.
     */
    public static function shippedKeepingKeys(self $set): self
    {
        return new self(array_values(self::shipped()), $set->next);
    }

    /**
     * What to store: own templates and the shipped ones that differ, so a later version's shipped values still reach
     * the templates nobody changed. Null while nothing differs and no own key was ever handed out.
     *
     * @return array{v: int, next: int, tiles: list<array>}|null
     */
    public function toStored(): ?array
    {
        $shipped = self::shipped();
        $tiles = [];
        foreach ($this->tiles as $tile) {
            if (!isset($shipped[$tile['key']]) || $tile !== $shipped[$tile['key']]) {
                $tiles[] = $tile;
            }
        }
        return $tiles === [] && $this->next === 1 ? null : ['v' => 1, 'next' => $this->next, 'tiles' => $tiles];
    }

    /**
     * @param bool $includeHidden false: only the templates the builder shows
     * @return list<array{key: string, label: string, source: string, medium: string, sources: list<string>, hidden: bool,
     *         builtIn: bool, changed: bool}> label '' = the shipped template's name (translated by the caller)
     */
    public function tiles(bool $includeHidden = true): array
    {
        $shipped = self::shipped();
        $out = [];
        foreach ($this->tiles as $tile) {
            if (!$includeHidden && $tile['hidden']) {
                continue;
            }
            $builtIn = isset($shipped[$tile['key']]);
            $base = $builtIn ? $shipped[$tile['key']] : null;
            $out[] = $tile + [
                'builtIn' => $builtIn,
                'changed' => $base !== null && [$tile['label'], $tile['source'], $tile['medium'], $tile['sources']]
                    !== [$base['label'], $base['source'], $base['medium'], $base['sources']],
            ];
        }
        return $out;
    }

    /**
     * Adds an own template after the others.
     *
     * @param list<mixed> $sources
     * @return string the new template's key
     */
    public function add(string $label, string $medium, string $source, array $sources): string
    {
        if (count(array_filter($this->tiles, fn($t) => self::isOwnKey($t['key']))) >= self::MAX_OWN) {
            throw new TemplateError('label', 'too_many', ['max' => self::MAX_OWN]);
        }
        $key = self::OWN . $this->next;
        $tile = [
            'key' => $key,
            'label' => self::label($label, true),
            'source' => self::value('source', $source, false),
            'medium' => self::value('medium', $medium, true),
            'sources' => self::suggestions($sources),
            'hidden' => false,
        ];
        $this->checkFree($tile, 'medium');
        $this->tiles[] = $tile;
        $this->next++;
        return $key;
    }

    /**
     * Changes a template; null keeps a value. An empty label gives a shipped template its own name back.
     *
     * @param list<mixed>|null $sources
     */
    public function update(string $key, ?string $label, ?string $medium, ?string $source, ?array $sources, ?bool $hidden): void
    {
        $index = $this->index($key);
        $tile = $this->tiles[$index];
        if ($label !== null) {
            $tile['label'] = self::label($label, self::isOwnKey($key));
        }
        if ($medium !== null) {
            $tile['medium'] = self::value('medium', $medium, true);
        }
        if ($source !== null) {
            $tile['source'] = self::value('source', $source, false);
        }
        if ($sources !== null) {
            $tile['sources'] = self::suggestions($sources);
        }
        if ($hidden !== null) {
            $tile['hidden'] = $hidden;
        }
        $this->checkFree($tile, $medium === null && $source === null && $hidden === false ? 'hidden' : 'medium');
        $this->tiles[$index] = $tile;
    }

    /** Deletes an own template; shipped ones can only be hidden. */
    public function delete(string $key): void
    {
        $index = $this->index($key);
        if (!self::isOwnKey($key)) {
            throw new TemplateError('key', 'built_in', ['key' => $key]);
        }
        array_splice($this->tiles, $index, 1);
    }

    private function index(string $key): int
    {
        foreach ($this->tiles as $i => $tile) {
            if ($tile['key'] === $key) {
                return $i;
            }
        }
        throw new TemplateError('key', 'not_found', ['key' => $key]);
    }

    /** a visible template never sets the source and medium of another visible one: the builder tells them apart by them */
    private function checkFree(array $tile, string $param): void
    {
        if ($tile['hidden']) {
            return;
        }
        $pair = [mb_strtolower($tile['source'], 'UTF-8'), mb_strtolower($tile['medium'], 'UTF-8')];
        foreach ($this->tiles as $other) {
            if ($other['key'] === $tile['key'] || $other['hidden']) {
                continue;
            }
            if ([mb_strtolower($other['source'], 'UTF-8'), mb_strtolower($other['medium'], 'UTF-8')] === $pair) {
                throw new TemplateError($param, 'same_values', ['key' => $other['key'], 'label' => $other['label'], 'source' => $other['source'], 'medium' => $other['medium']]);
            }
        }
    }

    private static function isOwnKey(string $key): bool
    {
        return (bool) preg_match('/^' . self::OWN . '[1-9][0-9]{0,5}$/', $key);
    }

    private static function label(string $label, bool $required): string
    {
        $label = ValueNormalizer::normalize($label, false);
        if ($required && $label === '') {
            throw new TemplateError('label', 'required');
        }
        if (mb_strlen($label, 'UTF-8') > self::MAX_LABEL) {
            throw new TemplateError('label', 'too_long', ['max' => self::MAX_LABEL]);
        }
        return $label;
    }

    private static function value(string $param, string $value, bool $required): string
    {
        $value = ValueNormalizer::normalize($value, false);
        if ($required && $value === '') {
            throw new TemplateError($param, 'required');
        }
        if (mb_strlen($value, 'UTF-8') > self::MAX_VALUE) {
            throw new TemplateError($param, 'too_long', ['max' => self::MAX_VALUE]);
        }
        return $value;
    }

    /**
     * @param list<mixed> $sources
     * @return list<string> cleaned, without empty ones and repeats (case-insensitive), in their order
     */
    private static function suggestions(array $sources): array
    {
        $out = [];
        $seen = [];
        foreach ($sources as $source) {
            if (!is_scalar($source)) {
                continue;
            }
            $value = self::value('sources', (string) $source, false);
            if (str_contains($value, ',')) {
                // one value each: the editor and the text form of the API split suggestions at commas
                throw new TemplateError('sources', 'comma', ['value' => $value]);
            }
            $lower = mb_strtolower($value, 'UTF-8');
            if ($value === '' || isset($seen[$lower])) {
                continue;
            }
            $seen[$lower] = true;
            $out[] = $value;
        }
        if (count($out) > self::MAX_SUGGESTIONS) {
            throw new TemplateError('sources', 'too_many', ['max' => self::MAX_SUGGESTIONS]);
        }
        return $out;
    }

    /**
     * A stored template made safe, null when it cannot be used: values that no longer pass the rules (an older
     * version, a hand-edited option) are not trusted.
     */
    private static function cleanStored(array $tile): ?array
    {
        $key = $tile['key'];
        if (!self::isOwnKey($key) && !isset(self::shipped()[$key])) {
            return null;
        }
        try {
            return [
                'key' => $key,
                'label' => self::label(is_scalar($tile['label'] ?? null) ? (string) $tile['label'] : '', self::isOwnKey($key)),
                'source' => self::value('source', is_scalar($tile['source'] ?? null) ? (string) $tile['source'] : '', false),
                'medium' => self::value('medium', is_scalar($tile['medium'] ?? null) ? (string) $tile['medium'] : '', true),
                'sources' => self::suggestions(self::storedSuggestions($tile['sources'] ?? null)),
                'hidden' => !empty($tile['hidden']),
            ];
        } catch (TemplateError $e) {
            return isset(self::shipped()[$key]) ? self::shipped()[$key] : null;
        }
    }

    /**
     * Stored suggestions as a list the rules accept: one with a comma (stored before commas were refused) becomes
     * several, and a list longer than allowed is cut, so the template itself is kept.
     *
     * @return list<string>
     */
    private static function storedSuggestions($sources): array
    {
        $out = [];
        foreach (is_array($sources) ? $sources : [] as $source) {
            if (!is_scalar($source)) {
                continue;
            }
            foreach (explode(',', (string) $source) as $part) {
                if (trim($part) !== '') {
                    $out[] = $part;
                }
            }
        }
        return array_slice($out, 0, self::MAX_SUGGESTIONS);
    }

    /** @return array<string, array{key: string, label: string, source: string, medium: string, sources: list<string>, hidden: bool}> */
    private static function shipped(): array
    {
        $out = [];
        foreach (Templates::defaults() as $template) {
            $out[$template['key']] = [
                'key' => $template['key'],
                'label' => '',
                'source' => $template['source'],
                'medium' => $template['medium'],
                'sources' => array_values($template['sources']),
                'hidden' => false,
            ];
        }
        return $out;
    }
}
