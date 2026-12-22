<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkCampaignManager\Campaign;

/**
 * Report numbers per campaign key: report labels that fold to one key are summed, empty labels are skipped.
 */
final class Numbers
{
    /** @var array<string, array{visits: int, conversions: int, revenue: float, goals: array<int, array{conversions: int, revenue: float}>}> */
    private array $byKey = [];

    /**
     * @param array<int, array{conversions: int, revenue: float}> $goals per Matomo goal id
     */
    public function add(string $label, int $visits, int $conversions, float $revenue, array $goals): void
    {
        $key = CampaignKey::of($label);
        if ($key === '') {
            return;
        }
        $row = ['visits' => $visits, 'conversions' => $conversions, 'revenue' => $revenue, 'goals' => []];
        foreach ($goals as $idGoal => $goal) {
            $row['goals'][(int) $idGoal] = ['conversions' => (int) $goal['conversions'], 'revenue' => (float) $goal['revenue']];
        }
        $this->byKey[$key] = isset($this->byKey[$key]) ? self::sum($this->byKey[$key], $row) : $row;
    }

    /**
     * @param array{visits: int, conversions: int, revenue: float, goals: array<int, array{conversions: int, revenue: float}>} $a
     * @param array{visits: int, conversions: int, revenue: float, goals: array<int, array{conversions: int, revenue: float}>} $b
     * @return array{visits: int, conversions: int, revenue: float, goals: array<int, array{conversions: int, revenue: float}>}
     */
    public static function sum(array $a, array $b): array
    {
        $a['visits'] += $b['visits'];
        $a['conversions'] += $b['conversions'];
        $a['revenue'] += $b['revenue'];
        foreach ($b['goals'] as $idGoal => $goal) {
            $was = $a['goals'][$idGoal] ?? ['conversions' => 0, 'revenue' => 0.0];
            $a['goals'][$idGoal] = [
                'conversions' => $was['conversions'] + $goal['conversions'],
                'revenue' => $was['revenue'] + $goal['revenue'],
            ];
        }
        return $a;
    }

    /** @return array<string, array{visits: int, conversions: int, revenue: float, goals: array}> */
    public function all(): array
    {
        return $this->byKey;
    }
}
