/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { Template, TemplateInput } from './api';

/** the same limits the API checks (Link/TemplateSet), so the person learns it at the field */
export const MAX_LABEL = 40;
export const MAX_VALUE = 100;
export const MAX_SUGGESTIONS = 12;

export type TemplateField = 'label' | 'source' | 'medium' | 'sources';

export type TemplateErrors = Partial<Record<TemplateField, string>>;

type Tr = (key: string, ...args: string[]) => string;

/** trimmed, white space runs as one space, as the API stores it */
export function cleanValue(value: string): string {
  return `${value}`.replace(/\s+/g, ' ').trim();
}

/** the suggestions field's text as a list: split at commas and line breaks, no empty or repeat */
export function splitSources(text: string): string[] {
  const seen: Record<string, boolean> = Object.create(null);
  return `${text}`.split(/[,\r\n]+/).map(cleanValue).filter((v) => {
    const lower = v.toLowerCase();
    if (v === '' || seen[lower]) {
      return false;
    }
    seen[lower] = true;
    return true;
  });
}

/**
 * The shown template that already sets this source and medium, null when there is none. Two shown
 * templates never set the same ones: the builder tells its tiles apart by them.
 */
export function sameValues(
  t: { source: string; medium: string },
  key: string,
  templates: Template[],
): Template | null {
  const medium = cleanValue(t.medium).toLowerCase();
  const source = cleanValue(t.source).toLowerCase();
  return templates.find((x) => x.key !== key && !x.hidden
    && x.medium.toLowerCase() === medium && x.source.toLowerCase() === source) || null;
}

/** the stored template holds what the form held; an empty name stands for the shipped one */
export function sameTemplate(t: Template, draft: TemplateInput, shipped = ''): boolean {
  return t.label === (cleanValue(draft.label) || shipped) && t.source === cleanValue(draft.source)
    && t.medium === cleanValue(draft.medium) && t.sources.join() === draft.sources.join();
}

/**
 * What keeps the template from being saved, per field. key '' = a new (own) template.
 */
export function checkTemplate(
  draft: TemplateInput,
  key: string,
  templates: Template[],
  tr: Tr,
): TemplateErrors {
  const errors: TemplateErrors = {};
  const own = key === '' || !(templates.find((t) => t.key === key) || { builtIn: false }).builtIn;
  const label = cleanValue(draft.label);
  const medium = cleanValue(draft.medium);
  const source = cleanValue(draft.source);
  if (own && label === '') {
    errors.label = tr('ErrorRequired', tr('TemplateName'));
  } else if (label.length > MAX_LABEL) {
    errors.label = tr('ErrorTooLong', tr('TemplateName'), `${MAX_LABEL}`);
  }
  if (medium === '') {
    errors.medium = tr('ErrorRequired', tr('FieldMedium'));
  } else if (medium.length > MAX_VALUE) {
    errors.medium = tr('ErrorTooLong', tr('FieldMedium'), `${MAX_VALUE}`);
  }
  if (source.length > MAX_VALUE) {
    errors.source = tr('ErrorTooLong', tr('FieldSource'), `${MAX_VALUE}`);
  }
  if (draft.sources.length > MAX_SUGGESTIONS) {
    errors.sources = tr('TemplateTooManySuggestions', `${MAX_SUGGESTIONS}`);
  } else if (draft.sources.some((v) => v.length > MAX_VALUE)) {
    errors.sources = tr('ErrorTooLong', tr('TemplateSuggestions'), `${MAX_VALUE}`);
  }
  const self = templates.find((t) => t.key === key);
  if (!errors.medium && !(self && self.hidden)) {
    const other = sameValues(draft, key, templates);
    if (other) {
      errors.medium = tr('TemplateSameValues', other.label);
    }
  }
  return errors;
}
