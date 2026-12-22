<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
namespace Piwik\Plugins\FeinwerkCampaignManager\Model;

use Piwik\Plugins\FeinwerkCampaignManager\Campaign\CampaignKey;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Overview;
use Piwik\Plugins\FeinwerkCampaignManager\Campaign\Spellings;
use Piwik\Plugins\FeinwerkCampaignManager\Dao\CampaignDao;
use Piwik\Plugins\FeinwerkCampaignManager\Http\InvalidInputException;
use Piwik\Plugins\FeinwerkCampaignManager\Http\NotFoundException;

/**
 * The spellings of a website that someone counts together as one campaign: read, put together, taken apart. A spelling
 * with details of its own, or one that is a campaign of the connected workspace, never counts with another campaign,
 * whatever is stored. Access is checked by the API before any call.
 */
class CampaignSpellings
{
    public const PER_CAMPAIGN_MAX = 50;
    public const PER_SITE_MAX = 1000;

    public function __construct(
        private SpellingStore $store,
        private CampaignDao $campaigns,
        private WorkspaceCampaigns $workspace,
        private Messages $messages
    ) {
    }

    /** what counts together now; asks no platform (the workspace's campaigns as a page last read them) */
    public function forSite(int $idSite): Spellings
    {
        $stored = $this->store->load($idSite);
        return $stored->isEmpty() ? $stored : $stored->among($this->ownCampaigns($idSite));
    }

    /**
     * As forSite(), for callers that have the website's campaigns at hand.
     *
     * @param array<string|int, mixed> $campaigns campaign key => details or workspace campaign
     */
    public function among(int $idSite, array $campaigns): Spellings
    {
        $stored = $this->store->load($idSite);
        // the workspace's last known ones too: while it does not answer the numbers stay as they are
        return $stored->isEmpty() ? $stored : $stored->among(array_merge(
            array_map('strval', array_keys($campaigns)),
            $this->workspace->lastKnownKeys($idSite)
        ));
    }

    /**
     * Counts further spellings with a campaign, in addition to those that already do. While connected it may ask the
     * platform for the website's campaigns, as the pages do.
     *
     * @param list<string> $spellings
     * @return array{campaign: string, spellings: list<string>} the campaign with all its further spellings
     */
    public function add(int $idSite, string $campaign, array $spellings): array
    {
        $key = $this->key('campaign', $campaign);
        if ($spellings === []) {
            throw new InvalidInputException($this->messages->required('spellings'));
        }
        // the workspace's campaigns as they are now, not only the ones a page read last
        $own = array_merge($this->ownCampaigns($idSite), array_map('strval', array_keys($this->workspace->forSite($idSite))));
        $now = $this->store->load($idSite)->among($own);
        $this->refuseSpelling($now, 'campaign', $key);
        $label = Overview::reportKey($key);
        $ownLabels = [];
        foreach ($own as $one) {
            $ownLabels[Overview::reportKey($one)][] = $one;
        }
        foreach ($ownLabels[$label] ?? [] as $one) {
            if (($this->campaigns->get($idSite, $one)['archived_at'] ?? null) !== null) {
                throw new InvalidInputException($this->messages->spellingsArchived($one));
            }
        }
        $keys = [];
        foreach ($spellings as $spelling) {
            $spelling = $this->key('spellings', $spelling);
            if (Overview::reportKey($spelling) === $label) {
                throw new InvalidInputException($this->messages->spellingIsCampaign($spelling));
            }
            if (isset($ownLabels[Overview::reportKey($spelling)])) {
                throw new InvalidInputException($this->messages->spellingOwnCampaign($spelling));
            }
            if (Overview::reportKey($now->campaignOf($spelling)) !== $label) {
                $this->refuseSpelling($now, 'spellings', $spelling);
            }
            $keys[] = $spelling;
        }
        $next = $now->with($key, $keys);
        $campaign = $next->campaignOf($key);
        if (count($next->of($campaign)) > self::PER_CAMPAIGN_MAX) {
            throw new InvalidInputException($this->messages->tooMany('spellings', self::PER_CAMPAIGN_MAX));
        }
        if ($next->count() > self::PER_SITE_MAX) {
            throw new InvalidInputException($this->messages->spellingsFull($idSite, self::PER_SITE_MAX));
        }
        $this->store->save($idSite, $next);
        return ['campaign' => $campaign, 'spellings' => $next->of($campaign)];
    }

    /**
     * Counts a spelling, or all further spellings of the campaign (''), for themselves again.
     *
     * @return array{campaign: string, spellings: list<string>} the campaign with the spellings that remain
     */
    public function remove(int $idSite, string $campaign, string $spelling): array
    {
        $key = $this->key('campaign', $campaign);
        $now = $this->forSite($idSite);
        $campaign = $now->campaignOf($key);
        $of = $now->isSpelling($key) ? [] : $now->of($campaign);
        if ($of === []) {
            throw new NotFoundException($this->messages->noSpellings($key, $idSite));
        }
        $one = trim($spelling) === '' ? '' : $this->key('spelling', $spelling);
        if ($one !== '' && !in_array(Overview::reportKey($one), $of, true)) {
            throw new NotFoundException($this->messages->spellingNotCounted($one, $campaign));
        }
        $next = $now->apart($campaign, $one);
        $this->store->save($idSite, $next);
        return ['campaign' => $campaign, 'spellings' => $next->of($campaign)];
    }

    /** @throws InvalidInputException when the value counts with another campaign */
    public function assertNoSpelling(int $idSite, string $param, string $value): void
    {
        $this->refuseSpelling($this->forSite($idSite), $param, CampaignKey::of($value));
    }

    private function refuseSpelling(Spellings $now, string $param, string $key): void
    {
        if ($now->isSpelling($key)) {
            throw new InvalidInputException($this->messages->spellingCounted($param, $key, $now->campaignOf($key)));
        }
    }

    /** @return list<string> campaigns with details (archived ones too) and those of the workspace */
    private function ownCampaigns(int $idSite): array
    {
        return array_merge($this->campaigns->values($idSite), $this->workspace->lastKnownKeys($idSite));
    }

    private function key(string $param, string $value): string
    {
        $key = CampaignKey::of($value);
        if ($key === '') {
            throw new InvalidInputException($param === 'campaign' ? $this->messages->campaignRequired() : $this->messages->required($param));
        }
        if (mb_strlen($key, 'UTF-8') > CampaignService::TEXT_MAX) {
            throw new InvalidInputException($this->messages->textTooLong($param, CampaignService::TEXT_MAX));
        }
        return $key;
    }
}
