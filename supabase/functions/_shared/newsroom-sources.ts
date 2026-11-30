export type NewsroomSource = {
  id: string;
  name: string;
  whatsappChannelUrl: string;
  whatsappChannelId: string;
  desk: "world" | "kenya" | "sports" | "food" | "technology" | "entertainment";
  region: string;
  ingestion: "meta_content_library_restricted" | "publisher_rss" | "aggregated_rss";
  rssUrl?: string;
  rssEnabled: boolean;
  notes: string;
};

/**
 * OPEN TAB source register.
 *
 * WhatsApp channel URLs are editorial source references, not public APIs.
 * Only documented publisher/aggregator RSS routes are polled automatically;
 * never scrape WhatsApp Web or automate a personal WhatsApp account.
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
  {
    id: "citizen-digital-whatsapp",
    name: "Citizen Digital",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029VafKpB3CRs1jqkwciN2w",
    whatsappChannelId: "0029VafKpB3CRs1jqkwciN2w",
    desk: "kenya",
    region: "Kenya & East Africa",
    ingestion: "publisher_rss",
    rssUrl: "https://citizen.digital/feed.xml",
    rssEnabled: true,
    notes: "Citizen Digital RSS is used for discovery. Verify sensitive claims against primary records and independent sources.",
  },
  {
    id: "ap-news-whatsapp",
    name: "Associated Press (AP News)",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029Va7Tv2j59PwNEyqGCi1y",
    whatsappChannelId: "0029Va7Tv2j59PwNEyqGCi1y",
    desk: "world",
    region: "International",
    ingestion: "publisher_rss",
    rssUrl: "https://flipboard.com/@associatedpress/top-stories-u7govdf1z.rss",
    rssEnabled: true,
    notes: "AP's Associated Press Flipboard publisher feed is used for discovery; confirm the WhatsApp channel identity in-app before relying on it as an official channel.",
  },
  {
    id: "reuters-whatsapp",
    name: "Reuters",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029Va993qu5q08m6Tl6jP0U",
    whatsappChannelId: "0029Va993qu5q08m6Tl6jP0U",
    desk: "world",
    region: "International",
    ingestion: "aggregated_rss",
    rssUrl: "https://news.google.com/rss/search?q=when:24h+site:reuters.com&ceid=US:en&hl=en-US&gl=US",
    rssEnabled: true,
    notes: "Google News site-filtered results are an aggregated discovery route, not a Reuters-owned feed. WhatsApp publisher identity remains unverified; corroborate independently.",
  },
  {
    id: "al-jazeera-english-whatsapp",
    name: "Al Jazeera English",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029Va6hGTmE50UjvzZI2g2Q",
    whatsappChannelId: "0029Va6hGTmE50UjvzZI2g2Q",
    desk: "world",
    region: "International",
    ingestion: "publisher_rss",
    rssUrl: "https://www.aljazeera.com/xml/rss/all.xml",
    rssEnabled: true,
    notes: "Al Jazeera English RSS is used for discovery. Confirm the WhatsApp channel identity in-app before treating it as official.",
  },
  {
    id: "the-verge-whatsapp",
    name: "The Verge",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029Va6yFEkId7nEOdxynY0s",
    whatsappChannelId: "0029Va6yFEkId7nEOdxynY0s",
    desk: "technology",
    region: "International",
    ingestion: "publisher_rss",
    rssUrl: "https://www.theverge.com/rss/index.xml",
    rssEnabled: true,
    notes: "The Verge RSS is used for technology and digital-culture discovery. Confirm the WhatsApp channel identity in-app before treating it as official.",
  },
  {
    id: "the-star-kenya-whatsapp",
    name: "The Star Kenya",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029Va2im5LBVJkyKvwsyt1s",
    whatsappChannelId: "0029Va2im5LBVJkyKvwsyt1s",
    desk: "kenya",
    region: "Kenya & East Africa",
    ingestion: "meta_content_library_restricted",
    rssEnabled: false,
    notes: "Added as a WhatsApp editorial reference. No verified RSS route is configured here; confirm channel identity in-app.",
  },
];

export const WHATSAPP_RSS_SOURCES = WHATSAPP_CHANNEL_SOURCES
  .filter((source) => source.rssEnabled && source.rssUrl)
  .map((source) => ({
    name: source.name,
    region: source.region,
    url: source.rssUrl!,
  }));
