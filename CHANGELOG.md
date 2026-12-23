# Changelog

## 5.8.0

- Overview: for users with write access the card of a campaign says how many visits Matomo counts under other spellings
  of it, and "Count together" adds them with one click, on the card itself. "Undo" takes it back. Later "Change" behind
  the names of the other spellings leads to the campaign's card on the data quality page, from the cards, the table and
  the campaign's page.
- Overview: a card that names visits under another spelling no longer warns that there was no visit since the start. In
  the table a very long campaign name or value no longer pushes the row's actions out of the card.
- Saved links: the list no longer shows the visits of the whole campaign as if they were the visits of one link. A link
  Matomo counts only with its campaign has no number, the list says where the numbers are, and the campaign's name leads
  to its page with all numbers.
- Campaign page: a campaign with a single link no longer recommends Marketing Campaigns Reporting. Once it runs, the
  table per link only appears when that link has numbers of its own; the campaign's numbers stand above.
- Feedback row: a shorter thanks, in narrow dashboard widgets the short question appears earlier and the support icon is
  easier to tap, and after a vote by keyboard the focus goes to the support link.
- Data quality: a link can name a spelling. The page then opens at its card, for example from a finding of Feinwerk
  Campaign Score.

## 5.7.0

- Data quality: "Count together" adds up the spelling variants of a campaign, for example "newsletter-november" and
  "newsletter_november". The overview, the campaign's page and its goal then count them as one campaign, for past days
  too, and name the other spellings. One click takes it back; Matomo's own reports stay as they are.
- Overview: for users with write access a line says how many campaigns Matomo counts under several spellings and leads
  to the data quality page.
- Dashboard widget "Running campaigns": the running campaigns with their visits in the selected period, progress towards
  the goal and warnings. Each name leads to the campaign's page.
- Link builder: the hint for a value almost the same as an existing one now also knows planned campaigns and the values
  Matomo counted lately, not only those of saved links, and leads to the spelling that counts. Planned campaigns stand
  first among the suggestions.
- Campaign page: where Matomo counts only some of the links apart, the reason stands once above the table instead of in
  every row.
- Campaigns overview: the goal of a campaign that ended more than 92 days ago says that its result is on the campaign's
  page, instead of standing there without a reason.
- Connection to Feinwerk Campaigns: when the trial or the workspace has ended, the texts say what still works: existing
  short links and QR codes keep redirecting for 12 months after the end. For print and events the link builder names the
  QR code whose target can still be changed after printing. The admin page's list of websites fits a phone.
- Tips: the result of a campaign with paid links names Feinwerk Conversions API instead of the page's usual tip
  (administrators and super users; "promotions = 0" switches it off as before). A tip on a paid plugin names its free
  trial with the price beside it, where the trial can start in this Matomo (Feinwerk Connector 5.16.0 or newer).
- API: new methods getCampaignSpellings, addCampaignSpellings and removeCampaignSpellings; campaigns carry "spellings",
  the values their numbers add up.

## 5.6.1

- Campaign page: where Matomo counts only the whole campaign and none of its links apart, the page lists the links and
  says why there are no numbers per link, instead of repeating the campaign's total for each of them. Without the free
  plugin Marketing Campaigns Reporting it links to the plugin in the Marketplace (super users).
- Campaign details: the goal of a campaign that has not started yet, or has no start date, is shown and kept. Until now
  the form opened without it, and saving any other change cleared the goal.
- Campaigns without dates: a newly planned one is in preparation (not ended), and one that nobody has visited for
  30 days has ended, also with links never marked live (it went back to "in preparation").
- Goals just missed read 99 % and "Goal missed", no longer 100 % and "Goal reached".
- Connection to Feinwerk Campaigns: an error page of a proxy or firewall (HTTP 401) no longer ends the connection for
  good; it works again as soon as the platform can be reached. Disconnecting behind such a page says that Feinwerk
  Campaigns did not confirm it. A connection an older version gave up for this reason is checked again once a day.
- QR code download: a proxy's page is no longer saved as a QR code file.
- Campaign table: a campaign of the connected Feinwerk Campaigns workspace that is not live yet can be started from its
  row menu, as from its card.
- Campaign table: all columns and the row menu fit the card on laptops (it was cut off below about 1300 pixels in German
  and French), and below 1240 pixels each campaign is one block instead of a table that scrolls sideways.
- Smaller fixes: a row menu closed by scrolling gives the focus back to its button, a link's channel and content stay
  together on narrow screens, more room between the analyse links and above the data quality tiles, the
  buttons of the summary to print keep their whole label on phones.

## 5.6.0

- One Campaigns page: the overview shows the campaigns as cards by phase or, with one switch, as a sortable table, and
  each campaign opens its page there. The table has the cards' warnings and actions (new link, details, Matomo's visitor
  log, archive or restore). The browser keeps the chosen view. The separate page All campaigns is gone; its addresses
  and bookmarks open the overview.
- With a segment that Matomo processes only in its archiving run, the overview, the campaign pages and the data quality
  page say so, instead of showing zeros without a word.
- Link builder: a campaign value with spaces or "+" gets a hint with a one-click fix, for example "Use
  winter-sale-2026" for "Winter Sale 2026", so the same campaign keeps one spelling.
- API documentation: previewPlatformLink and addPlatformLink say that shortLink and dynamicQr take 1 or 0, and
  previewLink documents the new hint for values with spaces or "+" (not_clean).
- Manual updates: replace the plugin's folder instead of copying the new files over it (README, Installation).

## 5.5.1

- Websites with more campaign values than Matomo keeps per report: Matomo's row "Others" no longer appears as a
  campaign in the overview, on the data quality page or among the link builder's suggestions.
- Goal progress of a campaign whose days lie before the 92 days the overview reads: the overview shows no number
  instead of 0 %, and the campaign page counts the goal over the campaign's own days.
- Campaign values with "+" or "%" (for example "summer+sale") now meet their numbers: Matomo shows them as "summer sale"
  in its reports.
- A link of an ended campaign no longer gets the warning "no visit since".
- Data quality: campaigns of the connected Feinwerk Campaigns workspace count as explained; the overview and data
  quality read up to 500 workspace campaigns of a website (100 before).
- Disconnecting from Feinwerk Campaigns also revokes the connection on servers without curl. The API answer of
  disconnectPlatform says whether the platform confirmed it (revoked).
- A Matomo goal that was deleted no longer blocks other changes of a campaign's details.
- Faster on websites with many campaigns and links: a campaign page reads each day of Matomo's reports once, the list of
  saved links checks a draft for its first visit at most every 10 minutes when it is only read (saving always checks),
  and the link builder's suggestions are calculated much faster.
- Matomo's pages outside the plugin no longer carry the plugin's texts, and its own pages only those the browser needs.
- API: a segment Matomo does not know, a list of dates without period=range, and text with invalid characters are
  answered with HTTP 400 naming the parameter. getConnectionStatus counts the platform links in use only with
  withUsage=1, and tells the anonymous user of a public website nothing about the workspace.
- Saved links: archiving the last link of the last page shows the page that is left; "New link" no longer takes over a
  campaign from an earlier step; when the numbers cannot be loaded, a line says so with "Try again".
- Campaign page: the graph no longer makes the page wider after the window was narrowed on another tab; "Best link" and
  "Weakest link" only appear when a link has visits and the two differ; the tabs stay on one line on phones.
- Data quality: the tile and the list "Without a saved link" count the same values.
- The confirmation before "Mark as live" (which cannot be undone) puts the focus on Cancel.
- A segment chosen above filters the numbers of the period; the phase of a campaign, its recent visits, warnings and goal
  progress always count all visits (and on the overview Matomo no longer processes the segment for 92 days on the
  first view).
- The overview shows the first 24 campaigns of each phase, those with a warning first; "Show all (n)" shows the rest.
  All campaigns keeps the full table. Archived campaigns count their goal over their own days, as active ones do.
- "New link" appears on every page, also for users who may only view: the link builder builds and copies links for them.
- When every campaign of a website is archived, the overview says so instead of "No campaigns in this period".
- Saved links: with a segment that Matomo processes only in its archiving run, a note says why the links can show 0.
- After a disconnect that Feinwerk Campaigns did not confirm, the admin page asks to remove the connection there too,
  with a link to the workspace. The question before a disconnect puts the focus on Cancel.
- The tip line no longer suggests Feinwerk Campaigns once this Matomo has been connected to it, whatever the state of
  the connection.
- README and FAQ: a draft counted by its campaign or by a link ID you typed goes live by its first visit only within
  about two months of saving; otherwise mark it live yourself.

## 5.5.0

- Link builder: administrators of a website can adapt its channel templates under "Edit templates": rename them, change
  source, medium and suggested sources, hide them, add their own (for example "paid" instead of "paid_social"), or go
  back to the shipped ones. Also through the API (addTemplate, updateTemplate, deleteTemplate, resetTemplates).
- Link builder connected to Feinwerk Campaigns: the channels come from the workspace (its channel cards and ad
  platforms), so the links follow its naming convention. A link with placeholders that an ad platform fills in is a full
  link only; one click removes them, then a short link and a QR code are possible.
- What the connection to Feinwerk Campaigns adds now says that short links can also run under your own domain (from the
  Business plan), instead of naming a fixed short domain.
- Buttons such as Cancel, Close, Try again, New link, Previous and Next have a border now, so they are recognisable as
  buttons.
- The main buttons are easier to read: a stronger shade of Matomo's colour in light mode, dark text in dark mode. The
  choice of the link type outlines the chosen option instead of filling it.
- The page that installs the Feinwerk Connector shows the right next step when the connector was downloaded but could not
  be activated.
- French: the space before a colon, semicolon, question or exclamation mark no longer breaks, so a line never starts
  with the mark; labels such as "Mot-clé : ..." in the link list and on campaign pages follow French spacing.

## 5.4.0

- Link builder while connected to Feinwerk Campaigns: one campaign field. Step 3 searches the campaigns of the workspace
  (by name or campaign value) and creates a new one there after a question; the separate panel with a second campaign
  field is gone.
- The link type is step 4 of the link builder, with and without a connection.
- "Your link" holds everything about the link while connected: the preview (marked as one), Create in Feinwerk
  Campaigns, and after creating the short link first, the full link, the QR code downloads and New link.
- A source or medium that is not in the workspace's list is explained right under its field, with the allowed values.
- Fields the workspace sets itself (link ID, group, parameter names) are no longer offered while connected.
- "New link" empties the form and puts the cursor into the target address.
- Typing a campaign's exact name and pressing Enter or leaving the field chooses it. A line under the field says what is
  going on: searching, no match, more matches, chosen.
- Create in Feinwerk Campaigns is off while the platform reports an error for the link (shown as an error, warnings
  stay warnings), and for a target outside the workspace's website the reason is said in plain words. A preview that
  could not be read can be tried again and does not block creating.
- While a link or campaign is created the question stays with "Creating…" and the fields wait. When a value is changed
  after creating, the created link stays in sight.
- A connection that drops no longer leaves the builder waiting without a word: after 30 seconds it says so and offers
  another try.
- The question before creating a link says what is true of its target: with a short link it can be changed later in Feinwerk
  Campaigns, without one it cannot.
- Errors Feinwerk Campaigns reports for a value name the field as the builder does.
- A website with more than 100 campaigns sees all of them in the overview and in All campaigns (Matomo cut the list at
  100 rows). The API documentation of every list names `filter_limit` and `filter_offset`.
- Buttons say what they do: "Create campaign" and "Create link" instead of two times "Yes, create".
- The website setting "Save campaign values in lower case" names Feinwerk Campaign Manager at the start of its help text,
  so it is clear in Administration › Websites › Manage which plugin it belongs to.
- German texts use Matomo's own word for a super user ("Hauptadministrator").

## 5.3.0

- What the connection to Feinwerk Campaigns adds is easier to see: the admin page compares Matomo alone with the
  platform, the link builder shows what short links and QR codes would give, and Data quality points to the naming
  convention. Only for users with admin access; `promotions = 0` switches it off.
- The admin page lists which website of this Matomo belongs to which website of the workspace, with a link to each
  one's link builder (new API method `getPlatformWebsites`).
- Campaign page: the campaign's numbers stand above the tabs, the heading leads back to All campaigns, New link is the
  main action and the rest sits in a small menu.
- All campaigns: sortable columns, a revenue column, empty columns left out, values only Matomo counted folded at the
  end.
- New campaign while connected: the name comes first and the workspace forms the value unless you set it yourself;
  Add details keeps the campaign value as it is.
- Saved links: the short link of a platform link as a small label, QR code and the link in Feinwerk Campaigns as small
  actions; "Link sent?" right under its link; Reset filters when a search finds nothing.
- Link builder while connected: the short link comes first in the result, New link after creating, a question before a
  new workspace campaign; editing a platform link shows its short link and QR code; the link type stands before Your
  link in both modes.
- Workspace campaigns show their real status in Feinwerk Campaigns (draft, ready, live, paused and so on) instead of a
  phase derived from their period, and while one is not live, "Start in Feinwerk Campaigns" opens it there.
- Data quality no longer takes two known campaigns for spelling variants of each other.
- Smaller: future start dates read "from" and carry the year, Data quality says why a spelling is recommended and no
  longer repeats its values, "Summary" without naming an audience, New link only for users who can save links.

## 5.2.0

- Connected to Feinwerk Campaigns, the overview and All campaigns also show the campaigns of the workspace for this
  website, with their name, dates and phase, and open them in Feinwerk Campaigns. Your own campaign details stay in
  this Matomo and take precedence.
- Connected, "New campaign" also creates the campaign in the workspace; goal and note stay in this Matomo. The
  campaign value may stay empty there: Feinwerk Campaigns forms it from the name, following the naming convention.
- The link builder offers the connection only under the link type, no longer also in the line above the page.

## 5.1.0

- Connection to Feinwerk Campaigns (optional): a super user connects this Matomo to a workspace under Administration,
  Platform, Feinwerk Campaigns. Connected, the link builder creates links in the workspace with its campaigns and naming
  convention, with a short link and a dynamic QR code; it asks first, because the link is live at once. The links are
  kept in the list of saved links, where Copy takes the short link, and the QR code downloads as SVG, PNG, PDF or EPS.
  Each page shows the connection and opens the workspace; a lost or blocked connection says so. Without a connection
  the link builder shows short link and QR code as needing one, and nothing is sent anywhere. `platform = 0` hides
  everything about it. Uninstalling the plugin ends the connection.

## 5.0.2

- With Marketing Campaigns Reporting active, a campaign page no longer fails with an error: its evolution graph uses
  that plugin's campaign report, because the plugin replaces Matomo's own.
- The link builder works again when a campaign value consists of digits only (for example 2025).
- "Analyse in Matomo" opens Matomo's visitor log with the campaign as segment, which works without archiving segments.
  The result of a campaign links devices, pages and goals only where Matomo archives segments on request.

## 5.0.1

- Listed on the Matomo Marketplace: the plugin's website link in Matomo leads to its page on plugins.feinwerk.io, with
  screenshots and answers to frequent questions.

## 5.0.0

- First version: the reporting category Campaigns with the overview, the link builder and the list of saved links.
- The overview shows every campaign by phase (running, in preparation, ended) with visits, conversions and revenue for
  the selected period, goal progress since the start and a warning when a running campaign brings no visit. Campaign
  details (display name, period, goal, notes) are added and changed in a side panel. Campaign values that only Matomo
  counted come last in their own group, closed while planned campaigns exist.
- First steps on the overview: Matomo goals, a saved link and campaign details, plus the recommended free plugin
  Marketing Campaigns Reporting with a link to its page in the Marketplace.
- The link builder suggests the campaign values your saved links use and those Matomo counted in the last 30 days.
- The link builder builds a campaign link in three steps (target, channel, campaign) and checks it while you type:
  whether the target belongs to the website, whether it already carries campaign parameters, whether Matomo stores
  every value, whether a value is almost the same as one you already use, and whether another saved link already
  carries the link ID.
- Saved links are shared by everyone with access to the website, with search, notes, dates of use, copy, edit, archive
  and restore. Saving the same link again finds the saved one. Each link shows its visits and conversions for the
  selected period: exactly per link with Marketing Campaigns Reporting and a link ID, otherwise shared by the links of
  the same campaign. The list links the overview and Matomo's campaign report for the numbers per campaign.
- Saved links are drafts until they go live: marked live (with a short confirmation, also offered right after copying
  a draft), first day of use reached, or their first visit counted; the list and the builder say since when and why. A
  live link keeps its target and campaign values so its numbers stay comparable; note and days of use still change, and
  "Use the values for a new link" starts a new draft from them. Campaign cards count their links per status.
- All campaigns: a table of the campaigns and one page per campaign with the tabs Preparation, Progress and Result,
  Matomo's own evolution graph, the numbers per link and a summary for decision makers to print.
- Data quality page: spelling variants Matomo counts as separate campaigns, with the recommended spelling, and the
  campaign values of the period that no saved link explains.
- One line under Matomo's own Campaign URL Builder leads to the link builder.
- Parameter names utm, mtm or the names this Matomo is configured for; with Marketing Campaigns Reporting active also
  group, placement and a link ID per saved link.
- Website option to save campaign values in lower case (on by default).
- Every function is available through the API module `FeinwerkCampaignManager`.
- At the end of every page a one-line question with thumbs up and down and a Support link; the Matomo server sends the
  vote, `feedback = 0` switches it off.
- Below that question, administrators see a one-line tip on another Feinwerk offer, for example the Feinwerk
  Campaigns platform or Matomo hosting; "×" hides it for 30 days and `promotions = 0` switches it off. Nothing is
  loaded from outside.
- Super users find "Install Feinwerk Connector" under Administration while the free Feinwerk Connector is not active:
  one click installs and activates it through Matomo's Marketplace; `connector_installer = 0` hides the entry.
- Matomo 5.0 or later and Matomo 6, light and dark mode, in English, German, French, Spanish and Italian.
