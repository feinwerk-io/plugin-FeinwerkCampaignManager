/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { Link } from './api';
import { reported } from './spellings';

/**
 * Matomo counts the link only with its whole campaign: it has no keyword, and no link ID that
 * Marketing Campaigns Reporting counts. The rule of Link\LinkBasis on the server, for pages that
 * have no results of the link (yet): a value that is blank in Matomo's reports ("+") is none.
 */
export default function countedWithCampaign(link: Link, mcrActive: boolean): boolean {
  const { campaignId, keyword } = link.values;
  return !(mcrActive && reported(campaignId || '')) && !reported(keyword || '');
}
