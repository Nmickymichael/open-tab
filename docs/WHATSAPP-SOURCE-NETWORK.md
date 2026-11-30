# OPEN TAB WhatsApp source network

The source register lives in `supabase/functions/_shared/newsroom-sources.ts`.

## Registered channels

| Channel | Editorial desk | Automated discovery route |
|---|---|---|
| The New York Times | World | WhatsApp reference only; commercial reuse requires permission |
| BBC News | World | BBC World RSS |
| TASTY FOOD RECIPES | Food & Living | WhatsApp reference only; independently develop and test recipes |
| TUKO.co.ke | Kenya & East Africa | Publisher RSS |
| BBC Football | Sports | BBC Sport Football RSS |
| Easy Cooking Tips | Food & Living | WhatsApp reference only; independently verify food safety |
| Citizen Digital | Kenya & East Africa | Citizen Digital RSS |
| Associated Press (AP News) | World | AP publisher feed on Flipboard |
| Reuters | World | Google News site-filtered RSS (aggregated, not Reuters-owned) |
| Al Jazeera English | World | Al Jazeera RSS |
| The Verge | Technology | The Verge RSS |
| The Star Kenya | Kenya & East Africa | WhatsApp reference only; no RSS route configured |

## Source identity and feed notes

WhatsApp invite links are stored as editorial references. A third-party directory badge is not sufficient proof that a channel is controlled by the named publisher. The AP, Reuters, Al Jazeera, The Verge and The Star WhatsApp destinations should be opened in WhatsApp and checked against each publisher's own website or verified social account before treating the channel itself as official.

The Reuters RSS route is a Google News query restricted to `site:reuters.com`; it is an aggregator feed, not a Reuters-owned RSS service. AP's configured RSS route is the Associated Press publisher's Flipboard top-stories feed. Citizen Digital, Al Jazeera English and The Verge have publisher-site RSS routes.

## Automated RSS routes currently enabled

- BBC News: `https://feeds.bbci.co.uk/news/world/rss.xml`
- TUKO.co.ke: `https://www.tuko.co.ke/?service=rss`
- BBC Sport Football: `https://feeds.bbci.co.uk/sport/football/rss.xml`
- Citizen Digital: `https://citizen.digital/feed.xml`
- Associated Press (AP News): `https://flipboard.com/@associatedpress/top-stories-u7govdf1z.rss`
- Reuters (aggregated via Google News): `https://news.google.com/rss/search?q=when:24h+site:reuters.com&ceid=US:en&hl=en-US&gl=US`
- Al Jazeera English: `https://www.aljazeera.com/xml/rss/all.xml`
- The Verge: `https://www.theverge.com/rss/index.xml`

These feeds provide discovery leads, not permission to republish publisher copy or photography. OPEN TAB must create original copy, preserve source links and attribution, corroborate material claims, and use independently licensed imagery. The New York Times' RSS route is deliberately not enabled for commercial automated ingestion pending written permission.

## WhatsApp access limitation

A public `whatsapp.com/channel/...` URL identifies a channel; it does not expose a supported, continuously pollable public-post API. Meta's Content Library API is a restricted research workflow, not the ordinary WhatsApp Business Cloud API. Do not scrape WhatsApp Web, automate a personal account, or bypass access controls.

Only configured RSS routes are polled automatically. WhatsApp URLs remain source references and manual story-lead references unless an authorised ingestion route becomes available.

## Food & Living rules

Food-channel posts are inspiration, not text to copy. Recipes published by OPEN TAB must be independently written and checked for coherent quantities, method, timing, temperature, allergen notes and food safety. If evidence is insufficient to validate a recipe, do not auto-publish it.

## Publishing gate

The current writer function still saves articles with `status: "review"`. This source-network change does not silently switch to public publication. Automatic publication must only be enabled after the backend demonstrates source corroboration, duplicate detection, category resolution and an auditable verification result. High-risk news and unverified claims must remain out of automatic publication.

## Deployment notes

The GitHub source branch and pull request are separate from production. Supabase deployment and cron verification still require access to the correct OPEN TAB Supabase project.
