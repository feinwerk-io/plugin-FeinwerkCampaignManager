<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Campaigns > Link builder: target, channel, campaign and the rest of the values; the link is
  built and checked by FeinwerkCampaignManager.previewLink while typing, saved by addLink, or by
  updateLink when the page is opened with idLink in the hash (the list's "Edit").
-->
<template>
  <div class="fwcmp-builder">
    <ActivityIndicator :loading="loading" />
    <Alert v-if="loadError" severity="danger">
      {{ loadError }}
      <button
        type="button"
        class="btn btn-outline fwcmp-retry"
        @click="load"
      >{{ tr('Retry') }}</button>
    </Alert>
    <Alert v-if="missingLink" severity="warning">
      {{ tr('LinkNotFound') }}
      <button type="button" class="btn btn-outline fwcmp-retry" @click="openList">
        {{ tr('ToTheLinks') }}
      </button>
    </Alert>
    <template v-if="ready">
      <div v-if="editing" class="fwcmp-editing">
        <p class="fwcmp-editing__title">
          <strong>{{ tr('EditingLink', editingLabel) }}</strong>
          <span
            :class="`fwcmp-badge fwcmp-badge--${editingStatus}`"
          >{{ tr(`LinkStatus_${editingStatus}`) }}</span>
          <span v-if="liveSinceText" class="fwcmp-editing__since">{{ liveSinceText }}</span>
          <button
            type="button"
            class="btn btn-outline fwcmp-editing__new"
            @click="startNew"
          >{{ tr('NewLink') }}</button>
        </p>
        <!-- made in Feinwerk Campaigns: its short link, QR code and the link there -->
        <p v-if="editingPlatform" class="fwcmp-editing__platform">
          <template v-if="editingPlatform.shortUrl">
            <code class="fwcmp-shortpill">{{ shortPill(editingPlatform.shortUrl) }}</code>
            <button
              type="button"
              class="fwcmp-action"
              @click="copyShort(editingPlatform.shortUrl)"
            >{{ shortCopied ? tr('Copied') : tr('PlatformLinkCopyShort') }}</button>
          </template>
          <a
            v-if="editingPlatform.qrUrl"
            class="fwcmp-action"
            :href="`${editingPlatform.qrUrl}&format=svg`"
            download
            :aria-label="tr('PlatformLinkQrOf', editingLabel)"
          ><span class="icon-download" aria-hidden="true" /> QR</a>
          <a
            v-if="editingPlatform.appUrl"
            class="fwcmp-applink"
            :href="editingPlatform.appUrl"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="tr('PlatformOpenLinkOf', editingLabel)"
          >Feinwerk Campaigns<span class="icon-outlink" aria-hidden="true" /></a>
        </p>
        <div v-if="!locked" class="fwcmp-hint">
          {{ tr('EditHint') }}
          <template v-if="canWrite">
            <button
              type="button"
              class="fwcmp-linkbutton fwcmp-editing__live"
              :disabled="dirty || markingLive"
              :aria-describedby="dirty ? 'fwcmp-live-first' : undefined"
              @click="askLive('header')"
            >{{ tr('MarkLive') }}</button>
            <span v-if="dirty" id="fwcmp-live-first">({{ tr('MarkLiveSaveFirst') }})</span>
          </template>
        </div>
        <div v-if="!locked && confirmLiveAt === 'header'" class="fwcmp-confirm" role="group">
          <span>{{ tr('MarkLiveConfirm') }}</span>
          <button
            type="button"
            class="btn fwci-primary"
            :disabled="markingLive"
            @click="markLive"
          >{{ tr('MarkLiveYes') }}</button>
          <button
            ref="confirmHeader"
            type="button"
            class="btn btn-outline"
            @click="confirmLiveAt = ''"
          >{{ tr('Cancel') }}</button>
        </div>
        <div
          v-if="locked"
          :class="wentLive ? 'fwcmp-msg fwcmp-msg--warning' : 'fwcmp-hint'"
          class="fwcmp-editing__lock"
          role="status"
        >
          {{ lockText }}
          <button
            v-if="canWrite"
            type="button"
            class="fwcmp-linkbutton"
            @click="saveAsNew"
          >{{ tr('SaveAsNewLink') }}</button>
        </div>
      </div>
      <div v-else-if="fromLive" class="fwcmp-hint fwcmp-editing__from">
        {{ tr(fromWorkspace ? 'NewFromLivePlatform' : 'NewFromLive', fromLive) }}
      </div>

      <!-- a live link: its saved values as a card, only the note and the days of use change -->
      <section v-if="locked" class="fwcmp-step fwcmp-livecard">
        <dl class="fwcmp-livecard__values">
          <div v-for="line in liveLines" :key="line.label">
            <dt>{{ line.label }}</dt>
            <dd>{{ line.value }}</dd>
          </div>
        </dl>
        <div class="fwcmp-row">
          <div class="fwcmp-col">
            <label class="fwcmp-label" for="fwcmp-start">{{ tr('StartDate') }}</label>
            <input id="fwcmp-start" v-model="form.startDate" class="fwcmp-input" type="date" />
          </div>
          <div class="fwcmp-col">
            <label class="fwcmp-label" for="fwcmp-end">{{ tr('EndDate') }}</label>
            <input
              id="fwcmp-end"
              v-model="form.endDate"
              class="fwcmp-input"
              type="date"
              :aria-invalid="datesWrong ? 'true' : 'false'"
              aria-describedby="fwcmp-end-msg"
            />
            <ul id="fwcmp-end-msg" class="fwcmp-msgs">
              <li v-if="datesWrong" class="fwcmp-msg fwcmp-msg--error">
                {{ tr('EndBeforeStart') }}
              </li>
            </ul>
          </div>
        </div>
        <label class="fwcmp-label" for="fwcmp-note">{{ tr('Note') }}</label>
        <textarea
          id="fwcmp-note"
          v-model="form.note"
          class="fwcmp-input fwcmp-note browser-default"
          rows="2"
          maxlength="1000"
        />
      </section>

      <!-- while the workspace makes the link its values stay as they are -->
      <div
        v-else
        class="fwcmp-steps"
        :class="{ 'is-waiting': creating }"
        :inert="creating"
      >

      <section class="fwcmp-step">
        <h3 class="fwcmp-step__title">
          <span class="fwcmp-step__no" aria-hidden="true">1</span>{{ tr('StepTarget') }}
        </h3>
        <label class="fwcmp-label" for="fwcmp-targetUrl">{{ tr('FieldTargetUrl') }}</label>
        <input
          id="fwcmp-targetUrl"
          v-model="form.targetUrl"
          class="fwcmp-input"
          type="url"
          inputmode="url"
          autocomplete="off"
          spellcheck="false"
          :placeholder="targetPlaceholder"
          :aria-invalid="hasError('targetUrl') ? 'true' : 'false'"
          aria-describedby="fwcmp-targetUrl-msg"
        />
        <ul id="fwcmp-targetUrl-msg" class="fwcmp-msgs">
          <li
            v-for="m in messagesFor('targetUrl')"
            :key="m.code"
            :class="`fwcmp-msg fwcmp-msg--${m.kind}`"
          >{{ m.message }}</li>
        </ul>
      </section>

      <section class="fwcmp-step">
        <h3 class="fwcmp-step__title">
          <span class="fwcmp-step__no" aria-hidden="true">2</span>{{ tr('StepChannel') }}
        </h3>
        <!-- the tiles wait for the connection status: the workspace's channels replace the
          website's own templates while connected, and the row should not change under a click -->
        <div v-if="tilesLoading" class="fwcmp-hint fwcmp-tiles__loading" role="status">
          {{ tr('TilesLoading') }}
        </div>
        <template v-else>
          <div v-if="fromWorkspace && shownTiles.length" class="fwcmp-hint fwcmp-tiles__from">
            {{ tr('TilesFromWorkspace') }}
          </div>
          <div
            v-if="mainTiles.length"
            class="fwcmp-tiles"
            role="group"
            :aria-label="tr('StepChannel')"
          >
            <button
              v-for="t in mainTiles"
              :key="t.key"
              type="button"
              class="fwcmp-tile"
              :aria-pressed="activeTemplate && activeTemplate.key === t.key ? 'true' : 'false'"
              @click="applyTemplate(t)"
            >
              <span class="fwcmp-tile__label">{{ t.label }}</span>
              <span class="fwcmp-tile__hint">{{ templateHint(t) }}</span>
            </button>
          </div>
          <template v-if="adTiles.length">
            <button
              type="button"
              class="fwcmp-disclosure fwcmp-tiles__toggle"
              :aria-expanded="adsOpen ? 'true' : 'false'"
              aria-controls="fwcmp-adtiles"
              @click="adsOpen = !adsOpen"
            ><span class="fwcmp-disclosure__mark" aria-hidden="true">{{
              adsOpen ? '▾' : '▸'
            }}</span>{{ adsLabel }}</button>
            <div
              v-show="adsOpen"
              id="fwcmp-adtiles"
              class="fwcmp-tiles"
              role="group"
              :aria-label="tr('TilesAdsLabel')"
            >
              <button
                v-for="t in adTiles"
                :key="t.key"
                type="button"
                class="fwcmp-tile"
                :aria-pressed="activeTemplate && activeTemplate.key === t.key ? 'true' : 'false'"
                @click="applyTemplate(t)"
              >
                <span class="fwcmp-tile__label">{{ t.label }}</span>
                <span class="fwcmp-tile__hint">{{ templateHint(t) }}</span>
              </button>
            </div>
          </template>
          <template v-if="!fromWorkspace">
            <div v-if="!templates.length" class="fwcmp-hint">{{ tr('TemplatesNoneShown') }}</div>
            <button
              v-if="canAdmin"
              type="button"
              class="fwcmp-linkbutton fwcmp-tiles__edit"
              @click="templatesOpen = true"
            >{{ tr('TemplatesEdit') }}</button>
          </template>
        </template>
        <TemplateEditor
          v-if="canAdmin"
          v-model:open="templatesOpen"
          :id-site="idSite"
          @changed="templates = $event"
        />
        <div class="fwcmp-row">
          <div v-for="field in sourceAndMedium" :key="field" class="fwcmp-col">
            <label class="fwcmp-label" :for="`fwcmp-${field}`">{{ label(field) }}</label>
            <input
              :id="`fwcmp-${field}`"
              v-model="form[field]"
              class="fwcmp-input"
              type="text"
              autocomplete="off"
              :aria-invalid="hasError(field) ? 'true' : 'false'"
              :aria-describedby="`fwcmp-${field}-msg`"
            />
            <div v-if="chips(field).length" class="fwcmp-chips">
              <span class="fwcmp-chips__label">{{ tr('Suggestions') }}</span>
              <button
                v-for="value in chips(field)"
                :key="value"
                type="button"
                class="fwcmp-chip"
                @click="form[field] = value"
              >{{ value }}</button>
            </div>
            <ul :id="`fwcmp-${field}-msg`" class="fwcmp-msgs">
              <li
                v-for="m in messagesFor(field)"
                :key="m.code"
                :class="`fwcmp-msg fwcmp-msg--${m.kind}`"
              >{{ m.message }}<button
                v-if="m.known"
                type="button"
                class="fwcmp-msg__fix"
                @click="useFix(field, m.known)"
              >{{ tr('UseValue', m.known) }}</button></li>
              <li v-if="notInList(field)" class="fwcmp-msg fwcmp-msg--warning">
                {{ tr('PlatformLinkNotInList', label(field), form[field].trim()) }}
                <span class="fwcmp-chips">
                  <button
                    v-for="value in listValues(field)"
                    :key="value"
                    type="button"
                    class="fwcmp-chip"
                    @click="form[field] = value"
                  >{{ value }}</button>
                  <span v-if="listRest(field)" class="fwcmp-chips__label">
                    {{ tr('PlatformLinkListRest', `${listRest(field)}`) }}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div v-if="!parameterSets.mcrActive" class="fwcmp-hint">{{ tr('McrHintShort') }}</div>
      </section>

      <section class="fwcmp-step">
        <h3 class="fwcmp-step__title">
          <span class="fwcmp-step__no" aria-hidden="true">3</span>{{ tr('StepCampaign') }}
        </h3>
        <label class="fwcmp-label" for="fwcmp-campaign">{{ tr('FieldCampaign') }}</label>
        <input
          id="fwcmp-campaign"
          v-model="form.campaign"
          class="fwcmp-input"
          type="text"
          autocomplete="off"
          :placeholder="tr(fromWorkspace ? 'PlatformLinkCampaignSearch' : 'CampaignPlaceholder')"
          :aria-invalid="hasError('campaign') ? 'true' : 'false'"
          :aria-describedby="fromWorkspace ? 'fwcmp-campaign-hint' : 'fwcmp-campaign-msg'"
          :readonly="fromWorkspace && !!platformLink && platformLink.creatingCampaign"
          @input="fromWorkspace && platformLink && platformLink.searchSoon()"
          @change="fromWorkspace && platformLink && platformLink.commit()"
          @keydown.enter="fromWorkspace && platformLink && platformLink.commit()"
        />
        <!-- connected: the workspace's campaigns instead of the values used here -->
        <PlatformCampaignPicker
          v-if="fromWorkspace && platformLink"
          :store="platformLink"
          input-id="fwcmp-campaign"
          hint-id="fwcmp-campaign-hint"
        />
        <template v-else>
          <div
            v-for="row in campaignChips"
            :key="row.label"
            class="fwcmp-chips"
          >
            <span class="fwcmp-chips__label">{{ row.label }}</span>
            <button
              v-for="value in row.values"
              :key="value"
              type="button"
              class="fwcmp-chip"
              :class="{ 'fwcmp-chip--counted': counted.includes(value) }"
              :title="counted.includes(value) ? tr('SuggestionCounted') : ''"
              @click="form.campaign = value"
            >{{ value }}<span
              v-if="counted.includes(value)"
              class="fwcmp-sr-only"
            > ({{ tr('SuggestionCounted') }})</span></button>
          </div>
        </template>
        <ul v-if="!fromWorkspace" id="fwcmp-campaign-msg" class="fwcmp-msgs">
          <li
            v-for="m in messagesFor('campaign')"
            :key="m.code"
            :class="`fwcmp-msg fwcmp-msg--${m.kind}`"
          >{{ m.message }}<button
            v-if="m.known"
            type="button"
            class="fwcmp-msg__fix"
            @click="useFix('campaign', m.known)"
          >{{ tr('UseValue', m.known) }}</button></li>
        </ul>
      </section>

      <!-- step 4, the link type, in both modes: connected the workspace's types,
           not connected the locked ones -->
      <PlatformLinkType
        v-if="platformLink"
        :store="platformLink"
        :app-url="(platform && platform.links.app) || ''"
        :for-print="forPrint"
        input-id="fwcmp-campaign"
      />
      <!-- not connected: short link and QR code locked, with the neutral line; no benefit
           copy, not promotion -->
      <section
        v-else-if="platform && platform.mode === 'standalone' && canWrite && !editing"
        class="fwcmp-step fwcmp-platformlink fwcmp-platformlink--locked"
      >
        <h3 class="fwcmp-step__title">
          <span class="fwcmp-step__no" aria-hidden="true">4</span>{{ tr('PlatformLinkType') }}
        </h3>
        <div class="fwcmp-platformlink__types">
          <SegmentedSwitch
            model-value="link"
            :options="lockedTypes"
            :label="tr('PlatformLinkType')"
          />
        </div>
        <div v-if="platform.promote && forPrint" class="fwcmp-hint">
          {{ tr('PlatformPrintBenefit') }}
        </div>
        <!-- what the two locked types would give: promotion, so admins only -->
        <div v-if="platform.promote" class="fwcmp-notice fwcmp-benefits__card">
          <ul class="fwcmp-benefits__previews">
            <!-- no short domain named: the customer's own domain counts -->
            <li>{{ tr('BenefitShortPreview') }}</li>
            <li v-if="!forPrint">{{ tr('BenefitQrPreview') }}</li>
            <li class="fwcmp-benefits__trial">{{ tr('BenefitsTrial') }}</li>
          </ul>
          <button
            type="button"
            class="btn btn-outline fwcmp-benefits__open"
            @click="benefitsOpen = true"
          >{{ tr('BenefitsOpen') }}</button>
        </div>
        <div class="fwcmp-hint">
          {{ tr('PlatformNeedsConnection') }}
          <a
            v-if="platform.canConnect && platform.connectUrl"
            class="fwcmp-platformlink__connect"
            :href="platform.connectUrl"
          >{{ tr('PlatformConnectShort') }}</a>
          <template v-else-if="platform.connectUrl">{{ tr('PlatformWordPress') }}</template>
          <template v-else>{{ tr('PlatformSuperUserConnects') }}</template>
        </div>
        <SidePanel
          v-if="platform.promote"
          :open="benefitsOpen"
          :title="tr('BenefitsTitle')"
          :close-label="tr('Close')"
          size="narrow"
          scope-class="fwcmp-builder"
          @update:open="benefitsOpen = $event"
        >
          <PlatformBenefits :more-url="platform.moreUrl || ''" />
          <template #footer>
            <a
              v-if="platform.canConnect && platform.connectUrl"
              class="btn fwci-primary"
              :href="platform.connectUrl"
            >{{ tr('PlatformConnect') }}</a>
            <span v-else class="fwcmp-hint">{{ tr('PlatformSuperUserConnects') }}</span>
          </template>
        </SidePanel>
      </section>
      <!-- connected, but the platform cannot be used now (lost, blocked, trial ended) -->
      <div
        v-else-if="canWrite && platform && platform.mode === 'connected' && !platform.connected
          && !editing"
        class="fwcmp-hint fwcmp-platformlink__off"
      >
        {{ platformReasonText }}
        <a
          v-if="platform.connectUrl"
          :href="platform.connectUrl"
        >{{ tr(canReconnect(platform.reason) ? 'PlatformReconnect' : 'PlatformDetails') }}</a>
      </div>

      <details class="fwcmp-more" :open="moreOpen" @toggle="onToggleMore">
        <summary>{{ tr('MoreFields') }}</summary>
        <div class="fwcmp-row">
          <div v-for="field in moreFields" :key="field" class="fwcmp-col">
            <label class="fwcmp-label" :for="`fwcmp-${field}`">{{ label(field) }}</label>
            <input
              :id="`fwcmp-${field}`"
              v-model="form[field]"
              class="fwcmp-input"
              type="text"
              autocomplete="off"
              :aria-invalid="hasError(field) ? 'true' : 'false'"
              :aria-describedby="`fwcmp-${field}-msg`"
            />
            <ul :id="`fwcmp-${field}-msg`" class="fwcmp-msgs">
              <li
                v-for="m in messagesFor(field)"
                :key="m.code"
                :class="`fwcmp-msg fwcmp-msg--${m.kind}`"
              >{{ m.message }}<button
                v-if="m.known"
                type="button"
                class="fwcmp-msg__fix"
                @click="useFix(field, m.known)"
              >{{ tr('UseValue', m.known) }}</button></li>
            </ul>
          </div>
          <!-- connected, the workspace's convention names the parameters -->
          <div v-if="!fromWorkspace" class="fwcmp-col">
            <label class="fwcmp-label" for="fwcmp-set">{{ tr('ParameterSet') }}</label>
            <select
              id="fwcmp-set"
              v-model="form.parameterSet"
              class="fwcmp-input fwcmp-select browser-default"
            >
              <option v-for="set in parameterSets.sets" :key="set.key" :value="set.key">
                {{ setLabel(set.key) }}
              </option>
            </select>
          </div>
        </div>
        <div class="fwcmp-row">
          <div class="fwcmp-col">
            <label class="fwcmp-label" for="fwcmp-start">{{ tr('StartDate') }}</label>
            <input
              id="fwcmp-start"
              v-model="form.startDate"
              class="fwcmp-input"
              type="date"
              :readonly="createdHere"
            />
          </div>
          <div class="fwcmp-col">
            <label class="fwcmp-label" for="fwcmp-end">{{ tr('EndDate') }}</label>
            <input
              id="fwcmp-end"
              v-model="form.endDate"
              class="fwcmp-input"
              type="date"
              :readonly="createdHere"
              :aria-invalid="datesWrong ? 'true' : 'false'"
              aria-describedby="fwcmp-end-msg"
            />
            <ul id="fwcmp-end-msg" class="fwcmp-msgs">
              <li v-if="datesWrong" class="fwcmp-msg fwcmp-msg--error">
                {{ tr('EndBeforeStart') }}
              </li>
            </ul>
          </div>
        </div>
        <label class="fwcmp-label" for="fwcmp-note">{{ tr('Note') }}</label>
        <textarea
          id="fwcmp-note"
          v-model="form.note"
          class="fwcmp-input fwcmp-note browser-default"
          rows="2"
          maxlength="1000"
          :readonly="createdHere"
        />
        <div v-if="createdHere" class="fwcmp-hint">{{ tr('PlatformLinkNoteLater') }}</div>
      </details>
      </div>

      <section class="fwcmp-result">
        <h3 class="fwcmp-step__title">{{ tr('YourLink') }}</h3>
        <!-- connected: the link the workspace makes, never a local one nobody saves -->
        <PlatformLinkResult
          v-if="fromWorkspace && platformLink"
          :store="platformLink"
          @new-link="startNew"
          @open-list="openList"
        />
        <template v-else>
        <p class="fwcmp-sr-only" role="status">{{ statusText }}</p>
        <Alert v-if="previewError" severity="warning">
          {{ tr('PreviewFailed') }}
          <button type="button" class="btn btn-outline fwcmp-retry" @click="runPreview">
            {{ tr('Retry') }}
          </button>
        </Alert>
        <pre v-if="shownUrl" class="fwcmp-url">{{ shownUrl }}</pre>
        <div v-else class="fwcmp-placeholder">
          {{ tr('LinkAppearsHere') }}
        </div>
        <ul v-if="otherWarnings.length" class="fwcmp-msgs">
          <li
            v-for="m in otherWarnings"
            :key="`${m.field}-${m.code}`"
            class="fwcmp-msg fwcmp-msg--warning"
          >{{ m.message }}</li>
        </ul>
        <div v-if="result && result.campaignIdOnSave" class="fwcmp-hint">
          {{ tr('LinkIdHint') }}
        </div>
        <div v-if="sameLink" class="fwcmp-hint">
          {{ tr('SameLinkSaved') }}
          <a href="" @click.prevent="openList">{{ tr('ToTheLinks') }}</a>
        </div>
        <div class="fwcmp-actions">
          <!-- one filled button per screen: Save for writers, Copy for view-only users -->
          <button
            type="button"
            :class="canWrite ? 'btn btn-outline' : 'btn fwci-primary'"
            :disabled="!shownUrl"
            @click="copyLink"
          >{{ copyLabel }}</button>
          <!-- not Matomo's SaveButton: it draws its own button, without the readable colour -->
          <button
            v-if="canWrite"
            type="button"
            class="btn fwci-primary fwcmp-save"
            :disabled="saving || !canSave"
            @click="save"
          >{{ editing ? tr('SaveChanges') : tr('SaveLink') }}</button>
          <ActivityIndicator v-if="canWrite" :loading="saving" />
        </div>
        <div v-if="copyFailed" class="fwcmp-msg fwcmp-msg--warning">{{ tr('CopyFailed') }}</div>
        <!-- after copying a saved draft: a quiet offer to mark it live -->
        <div
          v-if="sentHint && !locked && confirmLiveAt !== 'result'"
          class="fwcmp-hint fwcmp-sent"
        >
          {{ tr('SentHint') }}
          <button
            type="button"
            class="fwcmp-linkbutton"
            @click="askLive('result')"
          >{{ tr('MarkLive') }}</button>
        </div>
        <div v-if="confirmLiveAt === 'result'" class="fwcmp-confirm" role="group">
          <span>{{ tr('MarkLiveConfirm') }}</span>
          <button
            type="button"
            class="btn fwci-primary"
            :disabled="markingLive"
            @click="markLive"
          >{{ tr('MarkLiveYes') }}</button>
          <button
            ref="confirmResult"
            type="button"
            class="btn btn-outline"
            @click="confirmLiveAt = ''"
          >{{ tr('Cancel') }}</button>
        </div>
        <div v-if="!canWrite" class="fwcmp-hint">{{ tr('NeedWriteAccess') }}</div>
        <Alert v-if="saved" severity="success">
          {{ saved }}
          <a href="" @click.prevent="openList">{{ tr('ToTheLinks') }}</a>
        </Alert>
        <Alert v-if="saveError" severity="danger" role="alert">{{ saveError }}</Alert>
        </template>
      </section>
      <FeedbackBar
        v-if="feedback"
        class="fwcmp-page-feedback"
        :id-site="idSite"
        topic="link_builder"
        :question="tr('FeedbackQuestion_link_builder')"
        :feedback="feedback"
      />
      <PromoLine
        :promo="promo"
        :dismiss-label="tr('PromoDismiss')"
      />
    </template>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import {
  ActivityIndicator,
  Alert,
  MatomoUrl,
  translate,
} from 'CoreHome';
import {
  addLink,
  CheckMessage,
  ConnectionStatus,
  fetchConnectionStatus,
  fetchLink,
  fetchParameterSets,
  fetchSuggestions,
  fetchTemplates,
  FieldKey,
  FIELDS,
  Link,
  LinkForm,
  markLinkLive,
  ParameterSets,
  PlatformField,
  preview,
  Preview,
  Template,
  updateLink,
  updateLinkDetails,
} from './api';
import copyText from './clipboard';
import { createPlatformLink, PlatformLink, within } from './platformLink';
import PlatformCampaignPicker from './PlatformCampaignPicker.vue';
import PlatformLinkResult from './PlatformLinkResult.vue';
import PlatformLinkType from './PlatformLinkType.vue';
import SegmentedSwitch, { SegmentedOption } from './SegmentedSwitch.vue';
import SidePanel from './SidePanel.vue';
import PlatformBenefits from './PlatformBenefits.vue';
import TemplateEditor from './TemplateEditor.vue';
import { canReconnect, REASON_TEXT } from './platformReason';
import FeedbackBar, { FeedbackSettings } from './FeedbackBar.vue';
import PromoLine, { PromoVariables } from './PromoLine.vue';
import plainText from './plainText';
import shortDay from './shortDay';

/** values of a workspace list offered under a value that is not in it */
const LIST_SHOWN = 30;

const PREFIX = 'FeinwerkCampaignManager_';
const CATEGORY = 'FeinwerkCampaignManager_Campaigns';

const FIELD_LABELS: Record<FieldKey, string> = {
  campaign: 'FieldCampaign',
  source: 'FieldSource',
  medium: 'FieldMedium',
  keyword: 'FieldKeyword',
  content: 'FieldContent',
  campaignId: 'FieldCampaignId',
  group: 'FieldGroup',
  placement: 'FieldPlacement',
};

/** a message next to a field: an error blocks saving, a warning does not */
interface FieldMessage {
  code: string;
  kind: 'error' | 'warning';
  message: string;
  known: string;
}

function emptyForm(parameterSet: string): LinkForm {
  return {
    targetUrl: '',
    campaign: '',
    source: '',
    medium: '',
    keyword: '',
    content: '',
    campaignId: '',
    group: '',
    placement: '',
    parameterSet,
    startDate: '',
    endDate: '',
    note: '',
  };
}

function formOf(link: Link): LinkForm {
  return {
    // a generated link ID stays in the field, so the link shown is the saved one; sent back
    // unchanged it stays the generated ID (updateLink)
    ...link.values,
    targetUrl: link.targetUrl,
    parameterSet: link.parameterSet,
    startDate: link.startDate || '',
    endDate: link.endDate || '',
    note: link.note || '',
  };
}

function idLinkInHash(): number {
  const value = Number(MatomoUrl.hashParsed.value.idLink || 0);
  return Number.isInteger(value) && value > 0 ? value : 0;
}

/** how long the tiles wait for the connection status before the website's own ones show */
const STATUS_PATIENCE = 3000;

/** the value an ad network's tile gives this field, undefined when it gives none */
function networkValue(t: Template, field: FieldKey): string | undefined {
  if (field === 'content') {
    return t.content;
  }
  return field === 'keyword' ? t.term : undefined;
}

interface State {
  loading: boolean;
  loadError: string;
  missingLink: boolean;
  /** the connection to Feinwerk Campaigns (getConnectionStatus), null until read or on failure */
  platform: ConnectionStatus | null;
  /** the connected part: while this Matomo is connected, for writers, not while editing */
  platformLink: PlatformLink | null;
  /** the side panel with what the connection adds */
  benefitsOpen: boolean;
  /** the template editor (website admins) */
  templatesOpen: boolean;
  /** the key of the tile last clicked */
  chosenTile: string;
  /** what the last ad network tile wrote into content and keyword, and what stood there before */
  tileWrote: Partial<Record<FieldKey, { value: string; before: string }>>;
  /** the ad network tiles are shown */
  adsOpen: boolean;
  /** the connection status was answered (or took too long): the tiles can show */
  platformKnown: boolean;
  platformTimer: number;
  ready: boolean;
  parameterSets: ParameterSets;
  templates: Template[];
  suggestions: Record<string, string[]>;
  /** campaigns with details, offered first */
  planned: string[];
  /** campaign values only Matomo counted lately, offered after the saved ones */
  counted: string[];
  form: LinkForm;
  savedForm: string;
  editing: number;
  editingLabel: string;
  /** the edited link's status ('' for a new link) and its saved URL (shown while it is locked) */
  editingStatus: string;
  editingUrl: string;
  /** the edited link's part made in Feinwerk Campaigns */
  editingPlatform: Link['platform'] | null;
  shortCopied: boolean;
  editingGenerated: boolean;
  /** the link went live while it was edited here */
  wentLive: boolean;
  /** the live link whose values a new draft took ('' otherwise) */
  fromLive: string;
  markingLive: boolean;
  /** where the confirmation to mark live is open: header, result (after copying) or '' */
  confirmLiveAt: string;
  /** a saved draft was copied: offer to mark it live */
  sentHint: boolean;
  editingLiveSince: string;
  editingLiveReason: string;
  result: Preview | null;
  previewError: boolean;
  abort: AbortController | null;
  timer: number | null;
  moreOpen: boolean;
  saving: boolean;
  saved: string;
  saveError: string;
  copied: boolean;
  copyFailed: boolean;
}

export default defineComponent({
  props: {
    idSite: { type: Number, required: true },
    canWrite: { type: Boolean, default: false },
    /** admin access to the website: may change the builder's templates */
    canAdmin: { type: Boolean, default: false },
    siteUrl: { type: String, default: '' },
    /** the feedback row at the end of the page (Feinwerk kit); null in Widgetize embeds */
    feedback: { type: Object as PropType<FeedbackSettings | null>, default: null },
    /** the kit's tip line after the feedback row (Promo\PromoLine); null: none */
    promo: { type: Object as PropType<PromoVariables | null>, default: null },
  },
  components: {
    ActivityIndicator,
    Alert,
    FeedbackBar,
    PlatformCampaignPicker,
    PlatformLinkResult,
    PlatformLinkType,
    PromoLine,
    SegmentedSwitch,
    SidePanel,
    PlatformBenefits,
    TemplateEditor,
  },
  data(): State {
    return {
      loading: true,
      loadError: '',
      missingLink: false,
      platform: null,
      platformLink: null,
      benefitsOpen: false,
      templatesOpen: false,
      chosenTile: '',
      tileWrote: {},
      adsOpen: false,
      platformKnown: false,
      platformTimer: 0,
      ready: false,
      parameterSets: {
        sets: [],
        defaultSet: 'utm',
        fields: FIELDS,
        mcrOnlyFields: [],
        mcrActive: false,
        lowercaseValues: true,
      },
      templates: [],
      suggestions: {},
      planned: [],
      counted: [],
      form: emptyForm('utm'),
      savedForm: '',
      editing: 0,
      editingLabel: '',
      editingStatus: '',
      editingUrl: '',
      editingPlatform: null,
      shortCopied: false,
      editingGenerated: false,
      wentLive: false,
      fromLive: '',
      markingLive: false,
      confirmLiveAt: '',
      sentHint: false,
      editingLiveSince: '',
      editingLiveReason: '',
      result: null,
      previewError: false,
      abort: null,
      timer: null,
      moreOpen: false,
      saving: false,
      saved: '',
      saveError: '',
      copied: false,
      copyFailed: false,
    };
  },
  created() {
    this.load();
    // makes no outbound call while not connected; a failed read leaves the builder as it is
    fetchConnectionStatus().then((status) => {
      this.platform = status;
    }).catch(() => {
      this.platform = null;
    }).finally(() => {
      this.platformKnown = true;
    });
    // a slow answer does not hold the tiles back for long
    this.platformTimer = window.setTimeout(() => {
      this.platformKnown = true;
    }, STATUS_PATIENCE);
  },
  beforeUnmount() {
    window.clearTimeout(this.platformTimer);
    if (this.timer) {
      window.clearTimeout(this.timer);
    }
    if (this.abort) {
      this.abort.abort();
    }
    if (this.platformLink) {
      this.platformLink.dispose();
    }
  },
  watch: {
    /** values of an ad network (also restored ones) show the ad network tiles */
    activeTemplate(t: Template | null) {
      if (t && t.kind === 'network') {
        this.adsOpen = true;
      }
    },
    /** a fresh store each time, so nothing of an earlier link stays (as the panel's v-if did) */
    platformActive(active: boolean) {
      if (this.platformLink) {
        this.platformLink.dispose();
      }
      this.platformLink = active ? createPlatformLink({
        idSite: this.idSite,
        form: () => this.form,
        features: () => (this.platform ? this.platform.features
          : { shortLinks: false, qrCodes: false }),
        channelKey: () => (this.activeTemplate ? this.activeTemplate.key : ''),
        setField: this.setField,
        blocked: () => this.blockedText,
        foreignTarget: () => !!this.result && this.result.warnings.some(
          (m) => m.field === 'targetUrl' && m.code === 'host_not_in_site',
        ),
      }) : null;
    },
    form: {
      deep: true,
      handler() {
        this.saved = '';
        this.saveError = '';
        this.copied = false;
        this.copyFailed = false;
        this.schedulePreview();
      },
    },
  },
  computed: {
    /** this Matomo is connected and a new link can be made there */
    platformActive(): boolean {
      return this.ready && !!this.platform && this.platform.connected && this.canWrite
        && !this.editing;
    },
    /** the workspace has this website: campaign, link type and link come from there */
    fromWorkspace(): boolean {
      return !!this.platformLink && this.platformLink.ready;
    },
    sourceAndMedium(): FieldKey[] {
      return ['source', 'medium'];
    },
    creating(): boolean {
      return !!this.platformLink && this.platformLink.creating;
    },
    /** the link exists: its note and days change in the saved link, no longer here */
    createdHere(): boolean {
      return !!this.platformLink && !!this.platformLink.created;
    },
    /** why the fields do not allow a link in the workspace yet ('' when they do) */
    blockedText(): string {
      if (this.datesWrong) {
        return this.tr('EndBeforeStart');
      }
      return this.hasError('targetUrl') ? this.tr('PlatformLinkMissingFix') : '';
    },
    /** not connected: the link types shown locked */
    lockedTypes(): SegmentedOption[] {
      return ['link', 'short', 'qr'].map((t) => ({
        value: t,
        label: this.tr(`PlatformLinkType_${t}`),
        disabled: t !== 'link',
        title: t !== 'link' ? this.tr('PlatformNeedsConnection') : undefined,
      }));
    },
    /** connected but not usable now: the admin page's sentence for the reason */
    platformReasonText(): string {
      const key = this.platform ? REASON_TEXT[this.platform.reason] : '';
      return this.tr(key || 'PlatformUnavailableHere');
    },
    targetPlaceholder(): string {
      return this.siteUrl ? `${this.siteUrl.replace(/\/+$/, '')}/` : '';
    },
    moreFields(): FieldKey[] {
      const fields: FieldKey[] = ['keyword', 'content'];
      if (this.fromWorkspace) {
        // the link ID is the platform's, a group it does not know
        return this.parameterSets.mcrActive ? [...fields, 'placement'] : fields;
      }
      if (this.parameterSets.mcrActive) {
        fields.push('campaignId', 'group', 'placement');
      }
      return fields;
    },
    /** the channel whose values the form carries, so the tile follows the fields */
    /** the tile the values belong to: the one clicked while they still fit, else a matching one */
    activeTemplate(): Template | null {
      const medium = this.form.medium.trim().toLowerCase();
      const source = this.form.source.trim().toLowerCase();
      if (medium === '') {
        return null;
      }
      const tiles = this.shownTiles;
      const fits = (t: Template) => t.medium.toLowerCase() === medium;
      const chosen = tiles.find((t) => t.key === this.chosenTile);
      if (chosen && fits(chosen)
        && (chosen.source === '' || chosen.source.toLowerCase() === source)) {
        return chosen;
      }
      const exact = tiles.find((t) => fits(t) && t.source.toLowerCase() === source);
      return exact || tiles.find((t) => fits(t) && t.source === '') || null;
    },
    /** step 2's tiles: the workspace's channels and ad networks while it has this website */
    shownTiles(): Template[] {
      return this.fromWorkspace && this.platformLink ? this.platformLink.tiles : this.templates;
    },
    mainTiles(): Template[] {
      return this.shownTiles.filter((t) => t.kind !== 'network');
    },
    adTiles(): Template[] {
      return this.shownTiles.filter((t) => t.kind === 'network');
    },
    /** folded, the line names the chosen ad platform: no tile in sight shows it */
    adsLabel(): string {
      const text = this.tr('TilesAds', `${this.adTiles.length}`);
      const chosen = this.activeTemplate;
      return !this.adsOpen && chosen && chosen.kind === 'network'
        ? this.tr('LabelValue', text, chosen.label) : text;
    },
    /** until the connection status is known, and while the workspace is asked for its channels */
    tilesLoading(): boolean {
      if (!this.platformKnown) {
        // only who may create links there, and for a new link, gets the workspace's tiles
        return this.canWrite && !this.editing;
      }
      return this.platformActive && !!this.platformLink && this.platformLink.loading
        && !this.platformLink.ready;
    },
    /** warnings without a place of their own (not_read of hidden fields) */
    otherWarnings(): CheckMessage[] {
      const shown: string[] = ['targetUrl', 'campaign', 'source', 'medium', ...this.moreFields];
      return (this.result ? this.result.warnings : []).filter(
        (m) => !shown.includes(m.field) && !this.isMcrNotice(m),
      );
    },
    dirty(): boolean {
      return JSON.stringify(this.form) !== this.savedForm;
    },
    /** the API refuses it too; checked here so the person sees it at the field */
    datesWrong(): boolean {
      return this.form.startDate !== '' && this.form.endDate !== ''
        && this.form.endDate < this.form.startDate;
    },
    /** why the values are locked; behind a short link the target can change in the app */
    lockText(): string {
      if (this.wentLive) {
        return this.tr('LinkWentLive');
      }
      const short = this.editingPlatform && this.editingPlatform.shortUrl;
      return this.tr(short ? 'LinkIsLivePlatform' : 'LinkIsLive');
    },
    /** a live or ended link: target and values stay, note and dates change */
    locked(): boolean {
      return this.editing > 0 && this.editingStatus !== '' && this.editingStatus !== 'draft';
    },
    /** the link as it is: the saved one while locked, else the preview */
    shownUrl(): string {
      if (this.locked) {
        return this.editingUrl;
      }
      return this.result && this.result.url ? this.result.url : '';
    },
    /** a channel people print links for: flyers and posters, or an event */
    forPrint(): boolean {
      return !!this.activeTemplate && ['print', 'event'].includes(this.activeTemplate.key);
    },
    /** the campaign suggestions in two rows, at most six together: campaigns with details first */
    campaignChips(): { label: string; values: string[] }[] {
      const all = this.matching('campaign', this.suggestions.campaign || []);
      const planned = all.filter((v) => this.planned.includes(v)).slice(0, 4);
      const used = all.filter((v) => !this.planned.includes(v)).slice(0, 6 - planned.length);
      return [
        { label: this.tr('YourCampaigns'), values: planned },
        { label: this.tr('AlreadyUsed'), values: used },
      ].filter((row) => row.values.length > 0);
    },
    /** "since 12.11., first visit counted" for a live or ended link */
    liveSinceText(): string {
      if (!this.locked || !this.editingLiveSince || !this.editingLiveReason) {
        return '';
      }
      return this.tr('LiveSince', shortDay(this.editingLiveSince), this.tr(`LiveReason_${this.editingLiveReason}`));
    },
    /** the saved values of a locked link, as label and value lines */
    liveLines(): { label: string, value: string }[] {
      if (!this.savedForm) {
        return [];
      }
      const saved = JSON.parse(this.savedForm) as LinkForm;
      const lines = [
        { label: this.tr('FieldTargetUrl'), value: saved.targetUrl },
        { label: this.tr('SourceMedium'), value: [saved.source, saved.medium].filter((v) => v).join(' / ') },
        { label: this.tr('FieldCampaign'), value: saved.campaign },
      ];
      this.moreFields.forEach((field) => {
        if (saved[field]) {
          lines.push({ label: this.label(field), value: saved[field] });
        }
      });
      lines.push({ label: this.tr('ParameterSet'), value: this.setLabel(saved.parameterSet) });
      return lines.filter((l) => l.value !== '');
    },
    /** target, parameter set or a value differs from the saved link */
    valuesChanged(): boolean {
      if (!this.savedForm) {
        return false;
      }
      const saved = JSON.parse(this.savedForm) as LinkForm;
      const keys: (keyof LinkForm)[] = ['targetUrl', 'parameterSet', ...FIELDS];
      return keys.some((k) => saved[k] !== this.form[k]);
    },
    canSave(): boolean {
      if (this.locked) {
        return !this.saving && this.dirty && !this.valuesChanged && !this.datesWrong;
      }
      return !!this.result && this.result.valid && !this.saving && !this.sameLink
        && !this.previewError && this.dirty && !this.datesWrong;
    },
    sameLink(): number {
      if (!this.result || !this.result.existingIdLink) {
        return 0;
      }
      return this.result.existingIdLink === this.editing ? 0 : this.result.existingIdLink;
    },
    statusText(): string {
      if (!this.result) {
        return '';
      }
      return this.result.valid ? this.tr('LinkReady') : this.tr('LinkHasErrors');
    },
    copyLabel(): string {
      return this.copied ? this.tr('Copied') : this.tr('CopyLinkShort');
    },
  },
  methods: {
    shortPill(url: string): string {
      return url.replace(/^https?:\/\//i, '');
    },
    copyShort(url: string) {
      copyText(url).then(() => {
        this.shortCopied = true;
        window.setTimeout(() => {
          this.shortCopied = false;
        }, 2000);
      }).catch(() => undefined);
    },
    canReconnect,
    tr(key: string, ...args: string[]): string {
      return translate(PREFIX + key, ...args);
    },
    label(field: FieldKey): string {
      return this.tr(FIELD_LABELS[field]);
    },
    setLabel(key: string): string {
      if (key === 'own') {
        return this.tr('ParameterSetOwn');
      }
      return this.tr('ParameterSetNamed', key);
    },
    templateHint(t: Template): string {
      return [t.source, t.medium].filter((v) => v !== '').join(' / ');
    },
    /** a value from the workspace: the chosen campaign's */
    setField(field: string, value: string) {
      if (field === 'campaign') {
        this.form.campaign = value;
      }
    },
    /** the workspace's list for this field when its value is not in it */
    notInList(field: string): PlatformField | null {
      return this.fromWorkspace && this.platformLink ? this.platformLink.notInList(field) : null;
    },
    /** the list's values, what contains the typed text first */
    listValues(field: FieldKey): string[] {
      const list = this.notInList(field);
      const typed = this.form[field].trim().toLowerCase();
      const values = (list ? list.values : []).map((v) => v.value);
      const near = values.filter((v) => v.toLowerCase().includes(typed)
        || typed.includes(v.toLowerCase()));
      return near.concat(values.filter((v) => !near.includes(v))).slice(0, LIST_SHOWN);
    },
    /** how many values of the list are not shown */
    listRest(field: FieldKey): number {
      const list = this.notInList(field);
      return list ? Math.max(0, list.values.length - LIST_SHOWN) : 0;
    },
    load() {
      this.loading = true;
      this.loadError = '';
      this.missingLink = false;
      const idLink = idLinkInHash();
      Promise.all([
        fetchParameterSets(this.idSite),
        fetchTemplates(this.idSite),
        // suggestions are a help: without them the form still works
        Promise.all((['campaign', 'source', 'medium'] as FieldKey[]).map(
          (field) => fetchSuggestions(this.idSite, field).catch(() => []),
        )),
        // a link that is not there (another website, an old bookmark) is no reason to fail
        idLink ? fetchLink(this.idSite, idLink) : Promise.resolve(null),
      ]).then(([sets, templates, suggestions, link]) => {
        this.parameterSets = sets;
        this.templates = templates;
        this.planned = suggestions[0].filter((s) => s.source === 'campaign').map((s) => s.value);
        this.counted = suggestions[0].filter((s) => s.source === 'report').map((s) => s.value);
        this.suggestions = {
          campaign: suggestions[0].map((s) => s.value),
          source: suggestions[1].map((s) => s.value),
          medium: suggestions[2].map((s) => s.value),
        };
        if (link) {
          this.edit(link);
          this.moreOpen = true;
        } else {
          this.missingLink = idLink > 0;
          this.form = emptyForm(sets.defaultSet);
          // "New link" of a campaign in the overview
          const { campaign } = MatomoUrl.hashParsed.value;
          if (typeof campaign === 'string') {
            this.form.campaign = campaign;
          }
          this.savedForm = '';
        }
        this.ready = true;
      }).catch((e: Error) => {
        this.loadError = e && e.message ? plainText(e.message) : this.tr('LoadFailed');
      }).finally(() => {
        this.loading = false;
      });
    },
    edit(link: Link) {
      this.editing = link.idLink;
      this.fromLive = '';
      this.editingStatus = link.status || 'draft';
      this.editingUrl = link.url;
      this.editingPlatform = link.platform || null;
      this.editingLiveSince = link.liveSince || '';
      this.editingLiveReason = link.liveReason || '';
      this.confirmLiveAt = '';
      this.sentHint = false;
      this.editingGenerated = link.campaignIdGenerated;
      const sourceMedium = [link.values.source, link.values.medium].filter((v) => v !== '');
      this.editingLabel = sourceMedium.length
        ? `${link.values.campaign} (${sourceMedium.join(' / ')})`
        : link.values.campaign;
      this.forgetTile();
      this.form = formOf(link);
      this.savedForm = JSON.stringify(this.form);
    },
    /** another link in the form: no tile wrote its values */
    forgetTile() {
      this.chosenTile = '';
      this.tileWrote = {};
    },
    startNew() {
      // the browser's own dialog: accessible, and Matomo 5.0 has no confirm component to reuse
      // eslint-disable-next-line no-alert
      if (this.editing && this.dirty && !window.confirm(this.tr('DiscardChanges'))) {
        return;
      }
      MatomoUrl.updateHash({
        ...MatomoUrl.hashParsed.value,
        category: CATEGORY,
        idLink: null,
        campaign: null,
      });
      this.missingLink = false;
      this.editing = 0;
      this.editingLabel = '';
      this.editingStatus = '';
      this.editingUrl = '';
      this.editingPlatform = null;
      this.wentLive = false;
      this.fromLive = '';
      this.forgetTile();
      this.form = emptyForm(this.parameterSets.defaultSet);
      this.savedForm = '';
      this.result = null;
      if (this.platformLink) {
        this.platformLink.restart();
      }
      // the button that started it is gone
      this.$nextTick(() => {
        const target = document.getElementById('fwcmp-targetUrl');
        if (target) {
          target.focus();
        }
      });
    },
    applyTemplate(t: Template) {
      const before = this.activeTemplate;
      (['content', 'keyword'] as FieldKey[]).forEach((field) => {
        const wrote = this.tileWrote[field];
        const left = before && before.kind === 'network' ? networkValue(before, field) : undefined;
        // what the last ad network wrote goes with it, and what stood there before comes back;
        // without that memory (restored values) the value of the matching network goes
        if (wrote && this.form[field] === wrote.value) {
          this.form[field] = wrote.before;
        } else if (!wrote && left !== undefined && this.form[field] === left) {
          this.form[field] = '';
        }
        delete this.tileWrote[field];
        const value = networkValue(t, field);
        if (value !== undefined) {
          this.tileWrote[field] = { value, before: this.form[field] };
          this.form[field] = value;
          // the values the network sets stay in sight
          this.moreOpen = true;
        }
      });
      this.chosenTile = t.key;
      this.form.medium = t.medium;
      this.form.source = t.source;
      window.setTimeout(() => {
        const next = document.getElementById(t.source === '' ? 'fwcmp-source' : 'fwcmp-campaign');
        if (next) {
          next.focus();
        }
      }, 0);
    },
    /** values worth one click: the channel's sources first, then what the website uses */
    chips(field: FieldKey): string[] {
      const sources = field === 'source' && this.activeTemplate
        ? this.activeTemplate.sources : [];
      // a channel shows every source it suggests, at most twelve
      return this.matching(field, sources.concat(this.suggestions[field] || []))
        .slice(0, Math.max(6, sources.length));
    },
    /** the values that hold what is typed, each once, without the typed one */
    matching(field: FieldKey, values: string[]): string[] {
      const typed = this.form[field].trim().toLowerCase();
      return values.filter((v, i) => values.indexOf(v) === i
        && v.toLowerCase() !== typed && (typed === '' || v.toLowerCase().includes(typed)));
    },
    isMcrNotice(m: CheckMessage): boolean {
      return m.code === 'not_read' && m.details.needs === 'MarketingCampaignsReporting';
    },
    hasError(field: string): boolean {
      // connected, the campaign field is the workspace's: the local checks say nothing there
      if (field === 'campaign' && this.fromWorkspace) {
        return false;
      }
      return !!this.result && this.result.errors.some((m) => m.field === field);
    },
    messagesFor(field: string): FieldMessage[] {
      if (!this.result || (field === 'campaign' && this.fromWorkspace)) {
        return [];
      }
      // before a value is typed, "required" would only scold
      const typed = field === 'targetUrl' ? this.form.targetUrl : this.form[field as FieldKey];
      const out: FieldMessage[] = [];
      this.result.errors.forEach((m) => {
        if (m.field === field && !(m.code === 'required' && !typed)) {
          out.push({
            code: m.code, kind: 'error', message: m.message, known: '',
          });
        }
      });
      this.result.warnings.forEach((m) => {
        // no hyphen hint where the workspace's naming convention decides the spelling, nor for the
        // campaign the overview handed over: changing it would split a running campaign
        const keepSpelling = m.code === 'not_clean'
          && (this.fromWorkspace || this.handedOver(m.field, `${m.details.value || ''}`));
        if (m.field === field && !this.isMcrNotice(m) && !keepSpelling) {
          // the value the fix button sets: a known spelling, or the value with hyphens
          const fix = [m.details.known, m.details.clean].find((v) => typeof v === 'string');
          out.push({
            code: m.code,
            kind: 'warning',
            // the hyphen hint names only the reason: its button carries the value
            message: m.code === 'not_clean' ? this.tr('HintNotClean') : m.message,
            known: typeof fix === 'string' ? fix : '',
          });
        }
      });
      return out;
    },
    /** a fix button: takes its value, and the focus goes back to the field (the button goes) */
    useFix(field: FieldKey, value: string) {
      this.form[field] = value;
      this.$nextTick(() => {
        const input = document.getElementById(`fwcmp-${field}`);
        if (input) {
          input.focus();
        }
      });
    },
    /** the campaign value "New link" of the overview brought along */
    handedOver(field: string, value: string): boolean {
      const campaign = `${MatomoUrl.hashParsed.value.campaign || ''}`.trim().toLowerCase();
      return field === 'campaign' && value !== '' && value.toLowerCase() === campaign;
    },
    schedulePreview() {
      if (this.timer) {
        window.clearTimeout(this.timer);
      }
      this.timer = window.setTimeout(() => this.runPreview(), 300);
    },
    runPreview() {
      if (this.locked) {
        // nothing to build: the saved link stays as it is
        this.result = null;
        this.previewError = false;
        return;
      }
      if (this.form.targetUrl.trim() === '' && this.form.campaign.trim() === '') {
        this.result = null;
        this.previewError = false;
        return;
      }
      if (this.abort) {
        this.abort.abort();
      }
      const abort = new AbortController();
      this.abort = abort;
      within(preview(this.idSite, this.form, abort, this.editing)).then((result) => {
        if (this.abort === abort) {
          this.result = result;
          this.previewError = false;
        }
      }).catch(() => {
        // a newer preview replaced this one: nothing to say; otherwise the shown link is outdated
        if (this.abort === abort) {
          this.result = null;
          this.previewError = true;
        }
      });
    },
    copyLink() {
      if (!this.shownUrl) {
        return;
      }
      copyText(this.shownUrl).then(() => {
        this.copied = true;
        this.copyFailed = false;
        this.sentHint = this.canWrite && this.editing > 0 && this.editingStatus === 'draft' && !this.dirty;
        window.setTimeout(() => {
          this.copied = false;
        }, 2000);
      }).catch(() => {
        this.copyFailed = true;
      });
    },
    save() {
      if (!this.canSave) {
        return;
      }
      this.saving = true;
      this.saveError = '';
      let request: Promise<{ link: Link, existed: boolean }>;
      if (this.locked) {
        request = updateLinkDetails(this.idSite, this.editing, this.form)
          .then((r) => ({ ...r, existed: false }));
      } else if (this.editing) {
        request = updateLink(this.idSite, this.editing, this.form)
          .then((r) => ({ ...r, existed: false }));
      } else {
        request = addLink(this.idSite, this.form);
      }
      request.then((r) => {
        const message = r.existed ? this.tr('LinkExisted') : this.tr('LinkSaved');
        this.suggest(r.link);
        if (!this.editing) {
          MatomoUrl.updateHash({ ...MatomoUrl.hashParsed.value, idLink: r.link.idLink });
        }
        this.edit(r.link);
        if (this.result) {
          this.result = {
            ...this.result,
            url: r.link.url,
            existingIdLink: r.link.idLink,
            campaignIdOnSave: false,
          };
        }
        // after the form watcher has run for the reloaded values
        this.$nextTick(() => {
          this.saved = message;
        });
      }).catch((e: Error) => {
        this.saveError = e && e.message ? plainText(e.message) : this.tr('SaveFailed');
        this.checkWentLive();
      }).finally(() => {
        this.saving = false;
      });
    },
    /** a draft refused as it went live meanwhile: lock it, keep the typed values for a new link */
    checkWentLive() {
      if (!this.editing || this.locked) {
        return;
      }
      const idLink = this.editing;
      fetchLink(this.idSite, idLink).then((link) => {
        if (link && link.idLink === this.editing && link.status !== 'draft') {
          this.editingStatus = link.status;
          this.editingUrl = link.url;
          this.wentLive = true;
          this.saveError = '';
        }
      }).catch(() => {
        // the save error stays as it is
      });
    },
    /** "Als live markieren" asks first: it cannot be undone, so the focus goes to Cancel */
    askLive(at: string) {
      if (!this.editing || this.dirty) {
        return;
      }
      this.confirmLiveAt = at;
      this.$nextTick(() => {
        const button = this.$refs[at === 'header' ? 'confirmHeader' : 'confirmResult'] as HTMLElement | undefined;
        if (button) {
          button.focus();
        }
      });
    },
    markLive() {
      if (!this.editing || this.dirty) {
        return;
      }
      this.markingLive = true;
      markLinkLive(this.idSite, this.editing).then((link) => {
        this.edit(link);
        this.result = null;
      }).catch((e: Error) => {
        this.saveError = e && e.message ? plainText(e.message) : this.tr('SaveFailed');
      }).finally(() => {
        this.markingLive = false;
      });
    },
    /** the live link's values as a new draft; a generated link ID goes, the new one gets its own */
    saveAsNew() {
      const form = { ...this.form };
      if (this.editingGenerated) {
        form.campaignId = '';
      }
      const from = this.editingLabel;
      MatomoUrl.updateHash({
        ...MatomoUrl.hashParsed.value,
        category: CATEGORY,
        idLink: null,
        campaign: null,
      });
      this.editing = 0;
      this.editingLabel = '';
      this.editingStatus = '';
      this.editingUrl = '';
      this.editingPlatform = null;
      this.editingGenerated = false;
      this.wentLive = false;
      this.fromLive = from;
      this.saved = '';
      this.saveError = '';
      this.forgetTile();
      this.form = form;
      this.savedForm = '';
      this.result = null;
      this.runPreview();
      this.$nextTick(() => {
        const target = document.getElementById('fwcmp-campaign');
        if (target) {
          target.focus();
        }
      });
    },
    suggest(link: Link) {
      (['campaign', 'source', 'medium'] as FieldKey[]).forEach((field) => {
        const value = link.values[field];
        const list = this.suggestions[field] || [];
        if (value && !list.includes(value)) {
          this.suggestions[field] = [value, ...list];
        }
      });
    },
    openList() {
      MatomoUrl.updateHash({
        ...MatomoUrl.hashParsed.value,
        category: CATEGORY,
        subcategory: 'FeinwerkCampaignManager_Links',
        idLink: null,
        // the campaign the builder was opened with stays behind, not in the next "New link"
        campaign: null,
      });
    },
    onToggleMore(event: Event) {
      this.moreOpen = (event.target as HTMLDetailsElement).open;
    },
  },
});
</script>
