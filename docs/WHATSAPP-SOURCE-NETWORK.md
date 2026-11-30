# OPEN TAB WhatsApp source network

The source register lives in `supabase/functions/_shared/newsroom-sources.ts`.

## Registered channels

| Channel | Editorial desk | Automated route |
|---|---|---|
| The New York Times | World | WhatsApp reference only; commercial reuse requires permission |
| BBC News | World | BBC World RSS |
| TASTY FOOD RECIPES | Food & Living | WhatsApp reference only |
| TUKO.co.ke | Kenya & East Africa | Publisher RSS |
| BBC Football | Sports | BBC Sport Football RSS |
| Easy Cooking Tips | Food & Living | WhatsApp reference only |

## More sources researched for possible addition

The following invite links were located in public channel directories or publisher-linked social posts. They are candidates for the registry, not yet approved or automatically ingested:

- Citizen Digital: https://whatsapp.com/channel/0029VafKpB3CRs1jqkwciN2w
- Associated Press (AP News): https://whatsapp.com/channel/0029Va7Tv2j59PwNEyqGCi1y
- Reuters: https://whatsapp.com/channel/0029Va993qu5q08m6Tl6jP0U
- Al Jazeera English: https://whatsapp.com/channel/0029Va6hGTmE50UjvzZI2g2Q
- The Verge: https://whatsapp.com/channel/0029Va6yFEkId7nEOdxynY0s

Before enabling any candidate, verify the destination in WhatsApp, confirm publisher identity and check for an official publisher RSS/API route. Third-party directory badges alone do not prove that a channel is controlled by the named publisher.

## Important WhatsApp limitation

A public `whatsapp.com/channel/...` URL identifies a channel; it does not expose a supported, continuously pollable public-post API. Meta's documented Content Library API is a restricted research workflow, not the ordinary WhatsApp Business Cloud API. Do not scrape WhatsApp Web, automate a personal account, or bypass access controls.

Only verified publisher RSS routes are polled automatically. Channel URLs are retained as editorial source references and manual story-lead references.

## Automated RSS routes currently enabled

- BBC News: `https://feeds.bbci.co.uk/news/world/rss.xml`
- TUKO.co.ke: `https://www.tuko.co.ke/?service=rss`
- BBC Sport Football: `https://feeds.bbci.co.uk/sport/football/rss.xml`

These feeds provide discovery leads, not permission to republish publisher copy or photography. The writer must create original copy, preserve source links and attribution, and use independently licensed imagery. The New York Times' RSS route is deliberately not enabled for commercial automated ingestion pending written permission.

## Food & Living rules

Food-channel posts are inspiration, not text to copy. Recipes published by OPEN TAB must be independently written and checked for coherent quantities, method, timing, temperature, allergen notes and food safety. If evidence is insufficient to validate a recipe, do not auto-publish it.

## Publishing gate

The current writer function still saves articles with `status: "review"`. This source-network change does not silently switch to public publication. Automatic publication must only be enabled after the backend demonstrates source corroboration, duplicate detection, category resolution and an auditable verification result. High-risk news and unverified claims must remain out of automatic publication.

## Deployment notes

The GitHub source branch and pull request are separate from production. Supabase deployment and cron verification still require access to the correct OPEN TAB Supabase project.
