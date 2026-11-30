# OPEN TAB WhatsApp source network

The source register lives in `supabase/functions/_shared/newsroom-sources.ts`.

## Registered channels

| Channel | Editorial desk | Automated route |
|---|---|---|
| The New York Times | World | WhatsApp reference only; commercial RSS reuse requires permission |
| TASTY FOOD RECIPES | Food & Living | WhatsApp reference only |
| TUKO.co.ke | Kenya & East Africa | Publisher RSS |
| BBC Football | Sports | BBC Sport Football RSS |
| Easy Cooking Tips | Food & Living | WhatsApp reference only |

## Important WhatsApp limitation

A public `whatsapp.com/channel/...` URL identifies a channel; it does not expose a supported, continuously pollable public-post API. Meta's documented Content Library API can retrieve channel updates using Meta Content Library IDs, but its documented workflow is within the Meta Content Library/Secure Research Environment and is not the ordinary WhatsApp Business Cloud API. It must not be assumed available to a normal production newsroom. See:

- [Meta: WhatsApp channel update data](https://developers.facebook.com/documentation/meta-content-library/content-library-api/guides/wa-channel-update)
- [Meta: Content Library API endpoints](https://developers.facebook.com/documentation/meta-content-library/content-library-api/guides/mcl-endpoints)

Therefore, OPEN TAB stores all five channel references, but only uses verified publisher RSS endpoints for automated ingestion. Do not scrape WhatsApp Web, automate a personal WhatsApp account, or bypass channel access controls. If an authorised Meta Content Library integration becomes available to the publisher, it can be added behind a server-side connector.

## Automated RSS routes currently enabled

- TUKO.co.ke: `https://www.tuko.co.ke/?service=rss`
- BBC Sport Football: `https://feeds.bbci.co.uk/sport/football/rss.xml`

These feeds provide discovery leads, not permission to republish publisher copy or photography. The writer must create original copy, preserve source links and attribution, and use independently licensed imagery. The New York Times' RSS route is deliberately not enabled for commercial automated ingestion pending written permission.

## Food & Living rules

Food-channel posts are inspiration, not a source of text to copy. Recipes published by OPEN TAB must be independently written and checked for coherent ingredient quantities, method, timing, temperature, allergen notes where relevant, and food safety. If the evidence is insufficient to validate a recipe, do not auto-publish it.

## Publishing gate

The current writer function still saves generated articles with `status: "review"`. This source-network change does not silently switch it to public publication. Automatic publication must only be enabled after the backend can demonstrate source corroboration, duplicate detection, category resolution, and an auditable verification result. High-risk news (elections, conflict, crime, health, allegations) and unverified claims must remain out of automatic publication.

## Deployment notes

The GitHub repository is connected, but the Supabase project referenced in the existing scheduled SQL was not visible in the currently connected Supabase account when this change was prepared. The source registry and code can be committed, but the Edge Function and cron job cannot be deployed or verified until the correct OPEN TAB Supabase project is accessible.
