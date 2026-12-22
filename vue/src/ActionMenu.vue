<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  A small "more actions" menu (one primary action, the rest in a menu): a button
  with Matomo's "more" icon and a list of items, each a button or a link. Opens with click, Enter,
  Space or the down arrow; the arrow keys, Home and End move between the items; Escape and a click
  outside close it and return the focus to the button.
-->
<template>
  <div ref="root" class="fwcmp-menu">
    <button
      ref="toggle"
      type="button"
      class="fwcmp-action fwcmp-menu__toggle"
      aria-haspopup="true"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-label="label"
      @click="toggle"
      @keydown.down.prevent="openAt(0)"
    ><span class="icon-more-horiz" aria-hidden="true" /></button>
    <ul
      v-if="open"
      ref="list"
      class="fwcmp-menu__list"
      :class="{ 'fwcmp-menu__list--floating': floating }"
      :style="floating && place ? { top: `${place.top}px`, right: `${place.right}px` } : undefined"
      role="menu"
      :aria-label="label"
      @keydown="onKey"
    >
      <li v-for="item in items" :key="item.key" role="none">
        <a
          v-if="item.href"
          class="fwcmp-menu__item"
          role="menuitem"
          tabindex="-1"
          :href="item.href"
          :target="item.external ? '_blank' : undefined"
          :rel="item.external ? 'noopener noreferrer' : undefined"
          @click="close(!!item.external)"
        >{{ item.label }}<span
          v-if="item.external"
          class="icon-outlink"
          aria-hidden="true"
        /></a>
        <button
          v-else
          type="button"
          class="fwcmp-menu__item"
          role="menuitem"
          tabindex="-1"
          @click="choose(item.key)"
        >{{ item.label }}</button>
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';

export interface ActionMenuItem {
  key: string;
  label: string;
  /** a link instead of an action */
  href?: string;
  /** the link leaves Matomo: it opens in a new tab */
  external?: boolean;
}

/** where a floating list sits in the window, in pixels */
interface Place {
  top: number;
  right: number;
}

export default defineComponent({
  props: {
    items: { type: Array as PropType<ActionMenuItem[]>, required: true },
    /** the button's accessible name, e.g. "More actions for autumn-deals" */
    label: { type: String, required: true },
    /**
     * the list floats above the page, right-aligned to the button, upwards where the space below
     * ends: for a menu inside a scrolling table, whose box would cut it; a scroll or resize closes
     * it
     */
    floating: { type: Boolean, default: false },
  },
  emits: ['select'],
  data(): { open: boolean, place: Place | null } {
    return { open: false, place: null };
  },
  beforeUnmount() {
    this.unlisten();
  },
  methods: {
    toggle() {
      if (this.open) {
        this.close(true);
      } else {
        this.openAt(0);
      }
    },
    openAt(index: number) {
      this.open = true;
      document.addEventListener('mousedown', this.outside, true);
      if (this.floating) {
        this.placeBelow();
        window.addEventListener('scroll', this.closeQuietly, true);
        window.addEventListener('resize', this.closeQuietly);
      }
      this.$nextTick(() => {
        if (this.floating) {
          this.placeUpwardsIfNeeded();
        }
        this.focusItem(index);
      });
    },
    /** under the button, its right edge on the button's */
    placeBelow() {
      const toggle = this.$refs.toggle as HTMLElement | undefined;
      if (!toggle) {
        return;
      }
      const box = toggle.getBoundingClientRect();
      // the width without a classic scroll bar: a fixed element's right counts from there
      const width = document.documentElement.clientWidth;
      this.place = { top: box.bottom + 4, right: Math.max(8, width - box.right) };
    },
    /** where the list would end below the window, it opens above the button */
    placeUpwardsIfNeeded() {
      const toggle = this.$refs.toggle as HTMLElement | undefined;
      const list = this.$refs.list as HTMLElement | undefined;
      if (!toggle || !list || !this.place) {
        return;
      }
      const box = toggle.getBoundingClientRect();
      const { height } = list.getBoundingClientRect();
      if (box.bottom + 4 + height > window.innerHeight - 8) {
        this.place = { ...this.place, top: Math.max(8, box.top - 4 - height) };
      }
    },
    /** a scroll or resize: the focus goes back to the button only when it was in the list */
    closeQuietly() {
      const list = this.$refs.list as HTMLElement | undefined;
      const focused = !!list && list.contains(document.activeElement);
      this.close(focused);
    },
    unlisten() {
      document.removeEventListener('mousedown', this.outside, true);
      window.removeEventListener('scroll', this.closeQuietly, true);
      window.removeEventListener('resize', this.closeQuietly);
    },
    close(focusToggle: boolean) {
      this.open = false;
      this.unlisten();
      if (focusToggle) {
        const toggle = this.$refs.toggle as HTMLElement | undefined;
        if (toggle) {
          toggle.focus({ preventScroll: this.floating });
        }
      }
    },
    choose(key: string) {
      this.close(true);
      this.$emit('select', key);
    },
    outside(event: Event) {
      const root = this.$refs.root as HTMLElement | undefined;
      if (root && !root.contains(event.target as Node)) {
        this.close(false);
      }
    },
    itemsInDom(): HTMLElement[] {
      const root = this.$refs.root as HTMLElement | undefined;
      return root ? Array.from(root.querySelectorAll<HTMLElement>('.fwcmp-menu__item')) : [];
    },
    focusItem(index: number) {
      const all = this.itemsInDom();
      if (all.length) {
        // a floating list would read the focus's scrolling as a scroll and close
        all[(index + all.length) % all.length].focus({ preventScroll: this.floating });
      }
    },
    onKey(event: KeyboardEvent) {
      const all = this.itemsInDom();
      const current = all.indexOf(document.activeElement as HTMLElement);
      const moves: Record<string, number> = {
        ArrowDown: current + 1, ArrowUp: current - 1, Home: 0, End: all.length - 1,
      };
      if (event.key === 'Escape' || event.key === 'Tab') {
        if (event.key === 'Escape') {
          // the menu's Escape is not the page's
          event.preventDefault();
          event.stopPropagation();
        }
        this.close(event.key === 'Escape');
        return;
      }
      if (moves[event.key] !== undefined) {
        event.preventDefault();
        this.focusItem(moves[event.key]);
      }
    },
  },
});
</script>
