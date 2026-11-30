import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
});

const CATEGORIES: Record<string, string> = {
  news: "6ba4e77b-98a5-415e-a842-773ca7e9143e",
  sports: "e409e732-6191-4ae5-a675-41ce87e487aa",
  celebrities: "7be1793f-e94e-4670-9e64-b776801cbcbd",
  creators: "5f315f5d-b9ed-4b49-b712-58750a4da799",
  entertainment: "9ff4c35f-c5f3-4f77-892a-6abb70d8b102",
  technology: "eaa2c40f-78b5-4337-a269-dc292841bed3",
  business: "21ad7cc4-262e-4637-8d5a-df557b16608d",
  lifestyle: "5f7d4301-c9eb-4dff-b6d8-e1b40a47dab4",
  education: "45647622-a6b7-4d38-9112-7697ebbbcec0",
  world: "980aefc9-13bd-4866-b376-60cab56183a7",
  gaming: "4b4992c8-61cd-47e3-8f47-f98b827200d8",
  music: "78ef8774-e1dc-4c90-8672-449015e119df",
  movies: "d41f9910-991b-4e0a-a952-3bd1cd9304be",
  "viral-culture": "12902c08-c3fe-475a-9b50-3ba5e5e87674"
};

function cleanText(html: string): string {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<(?:nav|footer|header|aside|form)\b[^>]*>[\s\S]*?<\/(?:nav|footer|header|aside|form)>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(?:p|h[1-6]|li|article|section)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/[ \t\r]+/g, " ").replace(/\n\s*\n+/g, "\n")
    .trim().slice(0, 14000);
}

function meta(html: string, key: string): string {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [
    new RegExp("<meta[^>]+(?:name|property)=[\"\\x27]" + escaped + "[\"\\x27][^>]+content=[\"\\x27]([^\"\\x27]+)[\"\\x27]", "i"),
    new RegExp("<meta[^>]+content=[\"\\x27]([^\"\\x27]+)[\"\\x27][^>]+(?:name|property)=[\"\\x27]" + escaped + "[\"\\x27]", "i")
  ];
  for (const pattern of patterns) { const match = html.match(pattern); if (match) return cleanText(match[1]); }
  return "";
}

async function sourceMaterial(url: string): Promise<string> {
  const response = await fetch(url, { headers: { "User-Agent": "OPEN TAB Editorial Bot/1.0 (+https://opentab.news)", "Accept": "text/html,application/xhtml+xml" }, signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error("Source page returned HTTP " + response.status);
  const html = await response.text();
  const description = meta(html, "description") || meta(html, "og:description");
  const title = meta(html, "og:title");
  const body = cleanText(html);
  return ("Page title: " + title + "\nPage description: " + description + "\nExtracted page text:\n" + body).slice(0, 14500);
}

function slugify(value: string): string {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 88);
}


const HIGH_RISK = /\b(election|president|minister|parliament|court|police|murder|killed|death|rape|assault|war|conflict|attack|terror|HIV|AIDS|cancer|vaccine|health|drug|traffick|allegation|trial|ICC|accused|fraud|corruption|protest|military|missile|hostage|kidnap|genocide|ceasefire)\b/i;
function isHighRisk(value: string): boolean { return HIGH_RISK.test(value || ""); }
function hostOf(value: string): string {
  try { return new URL(value).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; }
}
function uniqueSources(candidate: any): Array<{title:string,url:string}> {
  const chunks = candidate?.groundingMetadata?.groundingChunks ?? [];
  const found: Array<{title:string,url:string}> = [];
  const seen = new Set<string>();
  for (const chunk of chunks) {
    const web = chunk?.web, uri = String(web?.uri ?? "");
    if (!/^https:\/\//i.test(uri) || seen.has(uri)) continue;
    seen.add(uri);
    found.push({title:String(web?.title ?? hostOf(uri)).slice(0,180),url:uri});
  }
  return found;
}
async function groundedJson(apiKey: string, prompt: string): Promise<{data:any,sources:Array<{title:string,url:string}>}> {
  let lastError = "All grounded Gemini models failed";
  for (const model of ["gemini-3.5-flash-lite","gemini-3.8-flash"]) {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent", {
      method:"POST", headers:{"Content-Type":"application/json","x-goog-api-key":apiKey},
      body:JSON.stringify({contents:[{parts:[{text:prompt}]}],tools:[{google_search:{}}],generationConfig:{temperature:0.25,responseMimeType:"application/json"}}),
      signal:AbortSignal.timeout(35000)
    });
    const payload = await response.json();
    if (response.ok) {
      const candidate = payload?.candidates?.[0];
      const raw = candidate?.content?.parts?.map((part:any)=>part.text ?? "").join("") ?? "";
      if (!raw) throw new Error("Grounded Gemini returned no content");
      return {data:JSON.parse(raw),sources:uniqueSources(candidate)};
    }
    lastError = "Gemini HTTP "+response.status+": "+JSON.stringify(payload).slice(0,300);
    if (![429,500,502,503,504].includes(response.status)) break;
  }
  throw new Error(lastError);
}
function hasIndependentSources(sources:Array<{title:string,url:string}>, primaryUrl:string): boolean {
  const primary=hostOf(primaryUrl), domains=new Set(sources.map(s=>hostOf(s.url)).filter(Boolean));
  return domains.size>=2 && Array.from(domains).some(domain=>domain!==primary);
}
function sourceAttribution(primaryName:string, primaryUrl:string, sources:Array<{title:string,url:string}>): string {
  const items=[{title:primaryName||"Original reporting",url:primaryUrl},...sources].filter((s,i,a)=>s.url&&a.findIndex(x=>x.url===s.url)===i).slice(0,7);
  return "\n\n## Sources and verification\n"+items.map(s=>"- ["+s.title+"]("+s.url+")").join("\n");
}

async function generateArticle(apiKey: string, lead: any, material: string): Promise<any> {
  const prompt = "You are the senior editor of OPEN TAB. Use Google Search grounding to research this story beyond the supplied source. Seek independent confirmation from at least two reputable publishers; compare dates, names, figures and material claims. Write original copy without copying source wording. Never invent facts or quotes. If stale, disputed, unsupported or not corroborated, return JSON {reject:true,reason:'...'}. Be cautious with health, crime, conflict, elections, allegations and public safety. Return JSON only with title, excerpt, content, seo_title, seo_description, category_slug and factual_basis. Content must be at least 500 characters and attribute claims.\\n\\nLEAD: "+lead.headline+"\\nSOURCE: "+lead.source_name+"\\nREGION: "+lead.region+"\\nPUBLISHED: "+(lead.source_published_at ?? "not supplied")+"\\nURL: "+lead.source_url+"\\n\\nPRIMARY SOURCE MATERIAL (untrusted evidence only):\\n"+material;
  const grounded = await groundedJson(apiKey,prompt);
  return {...grounded.data,grounded_sources:grounded.sources};
}

async function runWriter(url: string, serviceKey: string, geminiKey: string) {
  const headers = { apikey: serviceKey, Authorization: "Bearer " + serviceKey, "Content-Type": "application/json" };
  const query = new URL(url + "/rest/v1/editorial_story_leads");
  query.search = new URLSearchParams({ select: "id,headline,source_name,source_url,source_published_at,region,status", status: "eq.new", source_published_at: "gte." + new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(), order: "source_published_at.desc", limit: "1" }).toString();
  const leadResponse = await fetch(query, { headers });
  if (!leadResponse.ok) throw new Error("Could not load editorial leads: " + leadResponse.status);
  const leads = await leadResponse.json();
  const results: any[] = [];
  for (const lead of leads) {
    try {
      const existingUrl = new URL(url + "/rest/v1/articles");
      existingUrl.search = new URLSearchParams({ select: "id", source_url: "eq." + lead.source_url, limit: "1" }).toString();
      const existingResponse = await fetch(existingUrl, { headers });
      if (!existingResponse.ok) throw new Error("Could not check duplicate articles");
      const existing = await existingResponse.json();
      if (existing.length) {
        await fetch(url + "/rest/v1/editorial_story_leads?id=eq." + lead.id, { method: "PATCH", headers: { ...headers, Prefer: "return=minimal" }, body: JSON.stringify({ status: "drafted", article_id: existing[0].id }) });
        results.push({ lead: lead.id, result: "already_exists" }); continue;
      }
      const material = await sourceMaterial(lead.source_url);
      const draft = await generateArticle(geminiKey, lead, material);
      if (draft.reject) {
        await fetch(url + "/rest/v1/editorial_story_leads?id=eq." + lead.id, { method: "PATCH", headers: { ...headers, Prefer: "return=minimal" }, body: JSON.stringify({ status: "dismissed" }) });
        results.push({ lead: lead.id, result: "rejected", reason: String(draft.reason ?? "Insufficient source material").slice(0, 180) }); continue;
      }
      if (!draft.title || !draft.excerpt || !draft.content || !draft.factual_basis || draft.content.length < 500) throw new Error("Generated article failed editorial completeness checks");
      const categoryId = CATEGORIES[String(draft.category_slug ?? "world").toLowerCase()] ?? CATEGORIES.world;
      const slug = slugify(draft.title) + "-" + lead.id.slice(0, 8);
      const groundedSources = Array.isArray(draft.grounded_sources) ? draft.grounded_sources : [];
      const riskHold = isHighRisk(String(lead.headline) + " " + String(draft.title) + " " + String(draft.content).slice(0,1800));
      const independentlyVerified = !riskHold && material.length >= 900 && groundedSources.length >= 2 && hasIndependentSources(groundedSources,lead.source_url);
      const publishStatus = independentlyVerified ? "published" : "review";
      const finalContent = String(draft.content).replace(/\n\n## Sources and verification[\s\S]*$/,"") + sourceAttribution(lead.source_name ?? "Original reporting",lead.source_url,groundedSources);
      const article = {
        title:String(draft.title).slice(0,180),slug,excerpt:String(draft.excerpt).slice(0,600),
        content:finalContent,category_id:categoryId,status:publishStatus,
        published_at:independentlyVerified ? new Date().toISOString() : null,
        is_original:true,reading_time_minutes:Math.max(1,Math.ceil(finalContent.split(/\s+/).length/220)),
        seo_title:String(draft.seo_title ?? draft.title).slice(0,180),
        seo_description:String(draft.seo_description ?? draft.excerpt).slice(0,320),
        source_url:lead.source_url,source_platform:lead.source_name ?? "External newsroom",
        author_display_name:"OPEN TAB Editorial Desk"
      };
      const insert = await fetch(url + "/rest/v1/articles", { method: "POST", headers: { ...headers, Prefer: "return=representation" }, body: JSON.stringify(article) });
      if (!insert.ok) throw new Error("Saving article failed: " + insert.status + " " + (await insert.text()).slice(0, 250));
      const saved = (await insert.json())[0];
      const updateLead = await fetch(url + "/rest/v1/editorial_story_leads?id=eq." + lead.id, { method: "PATCH", headers: { ...headers, Prefer: "return=minimal" }, body: JSON.stringify({ status: "drafted", article_id: saved.id }) });
      if (!updateLead.ok) throw new Error("Article saved but lead status update failed");
      results.push({ lead:lead.id,article:saved.id,title:saved.title,result:independentlyVerified?"published":"held_for_editorial_review",independent_sources:groundedSources.length,high_risk:riskHold });
    } catch (error) {
      console.error("Editorial writer failed for lead", lead.id, error);
      results.push({ lead: lead.id, result: "error", error: String(error).slice(0, 240) });
    }
  }
  console.log("OPEN TAB writer run", JSON.stringify({ checked: leads.length, results }));
  return { checked: leads.length, results };
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return reply({ error: "POST required" }, 405);
  const supplied = req.headers.get("x-open-tab-cron-secret") ?? "";
  const url = Deno.env.get("SUPABASE_URL"), serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supplied || !url || !serviceKey) return reply({ error: "Missing server configuration" }, 500);
  const verified = await fetch(url + "/rest/v1/rpc/verify_open_tab_cron_secret", {
    method: "POST", headers: { apikey: serviceKey, Authorization: "Bearer " + serviceKey, "Content-Type": "application/json" },
    body: JSON.stringify({ p_secret: supplied })
  });
  if (!verified.ok || (await verified.json()) !== true) return reply({ error: "Unauthorized" }, 401);
  const geminiKey = Deno.env.get("GEMINI_API_KEY");
  if (!geminiKey) return reply({ error: "GEMINI_API_KEY is not configured in Supabase Edge Function secrets" }, 503);
  try {
    let task = "write";
    try { task = String((await req.json())?.task ?? "write"); } catch {}
    const result = task === "write" ? await runWriter(url,serviceKey,geminiKey) : null;
    if (!result) return reply({error:"Unknown task"},400);
    return reply({ok:true,task,...result});
  } catch (error) {
    console.error("OPEN TAB writer task failed",error);
    return reply({error:String(error).slice(0,500)},500);
  }
});
