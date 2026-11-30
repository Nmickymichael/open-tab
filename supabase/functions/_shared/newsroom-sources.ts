export type NewsroomSource = {
  id: string;
  name: string;
  whatsappChannelUrl: string;
  whatsappChannelId: string;
  desk: "world" | "kenya" | "sports" | "food" | "technology" | "entertainment";
  region: string;
  ingestion: "meta_content_library_restricted" | "publisher_rss";
  rssUrl?: string;
  rssEnabled: boolean;
  notes: string;
};

/**
 * OPEN TAB source register.
 *
 * WhatsApp channel URLs are editorial source references, not public APIs.
 * Only publisher RSS routes are polled automatically; never scrape WhatsApp
 * Web or automate a personal WhatsApp account to read channel updates.
 */
export const WHATSAPP_CHANNEL_SOURCES: NewsroomSource[] = [
  {
    id: "nyt-whatsapp",
    name: "The New York Times",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029Va1wf2DD38CK2PcdHG1N",
    whatsappChannelId: "0029Va1wf2DD38CK2PcdHG1N",
    desk: "world",
    region: "International",
    ingestion: "meta_content_library_restricted",
    rssEnabled: false,
    notes: "Use as a story lead only through an authorised connector. Obtain permission before commercial RSS reuse or substantial reuse of NYT material.",
  },
  {
    id: "bbc-news-whatsapp",
    name: "BBC News",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029Va7aTwe5vKAEyI4EIB2O",
    whatsappChannelId: "0029Va7aTwe5vKAEyI4EIB2O",
    desk: "world",
    region: "International",
    ingestion: "publisher_rss",
    rssUrl: "https://feeds.bbci.co.uk/news/world/rss.xml",
    rssEnabled: true,
    notes: "BBC World RSS is the automated discovery route; the public WhatsApp URL is retained as the editorial source reference.",
  },
  {
    id: "tasty-food-recipes",
    name: "TASTY FOOD RECIPES",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029Vb7jDbOFHWq2OMjbdo1Z",
    whatsappChannelId: "0029Vb7jDbOFHWq2OMjbdo1Z",
    desk: "food",
    region: "Food & Living",
    ingestion: "meta_content_library_restricted",
    rssEnabled: false,
    notes: "Recipe inspiration only. Create independently tested recipes; do not copy channel wording, photos, or full recipe instructions.",
  },
  {
    id: "tuko-whatsapp",
    name: "TUKO.co.ke",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029Va6K13p9RZAguEzmYM05",
    whatsappChannelId: "0029Va6K13p9RZAguEzmYM05",
    desk: "kenya",
    region: "Kenya & East Africa",
    ingestion: "publisher_rss",
    rssUrl: "https://www.tuko.co.ke/?service=rss",
    rssEnabled: true,
    notes: "Publisher RSS is the automated discovery route.",
  },
  {
    id: "bbc-football-whatsapp",
    name: "BBC Football",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029VaIzCUb2Jl8CEWrxj912",
    whatsappChannelId: "0029VaIzCUb2Jl8CEWrxj912",
    desk: "sports",
    region: "International football",
    ingestion: "publisher_rss",
    rssUrl: "https://feeds.bbci.co.uk/sport/football/rss.xml",
    rssEnabled: true,
    notes: "BBC Sport Football RSS is the automated discovery route.",
  },
  {
    id: "easy-cooking-tips",
    name: "Easy Cooking Tips",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029Vb7h6hyDTkKDcV17R63g",
    whatsappChannelId: "0029Vb7h6hyDTkKDcV17R63g",
    desk: "food",
    region: "Food & Living",
    ingestion: "meta_content_library_restricted",
    rssEnabled: false,
    notes: "Cooking inspiration only. Verify food-safety advice and independently test recipe quantities and methods.",
  },
];

export const WHATSAPP_RSS_SOURCES = WHATSAPP_CHANNEL_SOURCES
  .filter((source) => source.rssEnabled && source.rssUrl)
  .map((source) => ({
    name: source.name,
    region: source.region,
    url: source.rssUrl!,
  }));
