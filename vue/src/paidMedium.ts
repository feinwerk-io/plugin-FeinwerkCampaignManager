/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/**
 * cpc, ppc, paid, sem, display, retargeting and the like, alone or as a word of the medium
 * (paid_social, social-paid, google-ads), but not non-paid
 */
// eslint-disable-next-line max-len
const PAID = /^(?!no[nt]?[-_ .+])((.*[-_ .+])?(cp[acmv]|ppc|ads?)([-_ .+].*)?|(.*[-_ .+])?paid.*|sem|sea|display|retargeting|remarketing)$/i;

/** whether one of the media is an ad's */
export default function hasPaidMedium(media: string[]): boolean {
  return media.some((medium) => PAID.test(medium.trim()));
}
