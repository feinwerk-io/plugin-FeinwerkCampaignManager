__Is Campaign Manager free?__

Yes. Campaign Manager is free and licensed under the GPL v3 or later. Admins and super users see a short tip on other Feinwerk offers at the end of its pages; one line in Matomo's configuration file switches it off.

__What does Campaign Manager add to Matomo's own campaign reports?__

Matomo counts campaigns once visits with campaign parameters arrive. Campaign Manager helps before and after that: it builds consistent links, saves them for the whole team and gives each campaign a period, a goal and notes. The overview shows all campaigns by phase with goal progress, and the data quality page finds spelling variants that Matomo counts as separate campaigns and counts them together on request.

__Where do I find it?__

Under Campaigns › Overview for every website you can view, as cards or as a table. The same menu has the Link builder, Saved links and Data quality. For your dashboard there is the widget Running campaigns with visits, goal progress and warnings.

__Where do the numbers come from?__

All visits, conversions and revenue come from Matomo's own campaign report and, when active, from Marketing Campaigns Reporting. Campaign Manager reads the archived reports, so the usual archiving by cron job is enough.

__Can I add up a campaign that Matomo counts under several spellings?__

Yes. Count together adds up the variants, for example newsletter-november and newsletter_november: on the campaign's card in the overview or on the data quality page. The overview, the campaign's page and its goal then count them as one campaign, for past days too. One click takes it back. Matomo's own reports stay as they are and still show each spelling in its own row.

__Do I need the Marketing Campaigns Reporting plugin?__

No, Campaign Manager works without it. With that free plugin, Matomo also stores source, medium, content, group, placement and a link ID, so each saved link is counted on its own. Without it Matomo counts a link on its own only by a keyword of its own, and otherwise only the whole campaign, which is why the overview recommends the plugin. Links get their link ID when you save them while the plugin is active; to count an older link on its own, enter a link ID in the link builder and save it as a new link.

__Can I adapt the channels in the link builder?__

Yes. Administrators of a website open Edit templates in the link builder. They rename the channels, change their source, medium and suggested sources (for example paid instead of paid_social), hide them, add their own or go back to the shipped ones. The changes apply to this website only; saved links stay as they are.

__What do draft, live and ended mean?__

A new link is a draft and can change freely. It is live once you mark it live, its first day of use is reached or Matomo counts its first visit; from then on its target and campaign values stay, so its numbers stay comparable. A draft counted by its campaign or by a link ID you typed goes live by its first visit only when that visit comes within about two months of saving; otherwise mark it live yourself. After its last day of use it is ended.

__Where is my data stored?__

Saved links, campaign details, adapted channel templates and the spellings you count together stay in your Matomo database. Without a connection to Feinwerk Campaigns, the only thing that leaves your Matomo is a feedback vote when someone clicks a thumb. When a super user connects Matomo to Feinwerk Campaigns, their browser sends the platform the address of this Matomo, a return address, a check value and, to prefill sign-in or sign-up, their e-mail address and the websites of this Matomo (id, name and addresses). Connected, your Matomo server calls the platform only with the connection's access key: to read the workspace's websites, naming convention (with its channels and ad platforms) and campaigns and to create campaigns, links, short links and QR codes. No visitor data and no Matomo access token go to the platform.

__Which Matomo versions and permissions does Campaign Manager need?__

Matomo 5.0 or later and Matomo 6, light and dark mode, in English, German, French, Spanish and Italian. With view access to a website you can build and copy links and see the numbers; saving and changing them needs write access, adapting the channels of the link builder admin access.

__Can I connect it to Feinwerk Campaigns?__

Yes, optionally. A super user connects this Matomo to a workspace of the Feinwerk Campaigns platform under Administration, Platform, Feinwerk Campaigns. Connected, the link builder creates links in the workspace with its campaigns, channels, ad platforms and naming convention, with a short link and a dynamic QR code. Without a connection everything else works the same.

__Can I use it through the API or an AI assistant?__

Yes. Everything the pages do is also available through Matomo's HTTP API, module FeinwerkCampaignManager. Invalid input answers with HTTP 400 and a message that names the parameter and the allowed values.
