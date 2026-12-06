import { SaxesParser } from "saxes";

export const owner = "vishalraghav0290";
export const publication = "https://vishalraghav.hashnode.dev";
export const site = "https://vishalraghav.dev";
export const feed = publication + "/rss.xml";

export type Article = { title: string; link: string; publishedAt: string };
export type Repository = {
  name: string;
  description: string;
  language: string;
  topics: string[];
  stars: number;
  forks: number;
  pushed: string;
  demo?: string;
};

function https(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url;
  } catch { /* A missing homepage is normal. */ }
}

function clean(value: unknown) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
}

export function parseFeed(xml: string): Article[] {
  const articles = new Map<string, Article>();
  const stack: string[] = [];
  let item: Record<string, string> = {};
  const parser = new SaxesParser();
  parser.on("doctype", () => { throw new Error("DTD is not allowed"); });
  parser.on("opentag", ({ name }) => {
    stack.push(name);
    if (stack.length > 32) throw new Error("Feed too deep");
    if (stack.join("/") === "rss/channel/item") item = {};
  });
  const append = (text: string) => {
    const key = stack[3];
    if (stack.length === 4 && ["title", "link", "pubDate"].includes(key)) {
      item[key] = (item[key] || "") + text;
    }
  };
  parser.on("text", append);
  parser.on("cdata", append);
  parser.on("closetag", () => {
    if (stack.join("/") === "rss/channel/item") {
      const title = clean(item.title);
      const url = https(clean(item.link));
      const date = Date.parse(item.pubDate);
      if (title && url?.origin === publication && url.pathname !== "/" && Number.isFinite(date)) {
        const link = publication + url.pathname;
        const publishedAt = new Date(date).toISOString();
        if ((articles.get(link)?.publishedAt ?? "") < publishedAt) {
          articles.set(link, { title, link, publishedAt });
        }
      }
    }
    stack.pop();
  });
  parser.write(xml).close();
  return [...articles.values()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 6);
}

function metric(value: unknown) {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0 ? value : 0;
}

// Only fields from GitHub's public owner endpoint are eligible for publication.
export function readRepo(raw: unknown): Repository | undefined {
  if (!raw || typeof raw !== "object") return;
  const r = raw as Record<string, unknown>;
  const name = clean(r.name);
  if (!/^[\w.-]+$/.test(name) || r.full_name !== owner + "/" + name ||
      r.private !== false || r.visibility !== "public" || r.fork || r.archived || r.disabled ||
      r.is_template || !metric(r.size) || [owner, "vishalraghav-protfolio"].includes(name.toLowerCase())) return;
  const topics = Array.isArray(r.topics) ? r.topics.map(clean).filter(Boolean) : [];
  if (topics.includes("portfolio-hidden")) return;
  const description = clean(r.description);
  const demo = https(clean(r.homepage))?.href;
  const language = clean(r.language);
  const stars = metric(r.stargazers_count);
  const forks = metric(r.forks_count);
  const tagged = topics.includes("portfolio-featured") || topics.includes("portfolio-experiment");
  if (!tagged && (!language || /^(learn|tutorial|practice|test[-_]|demo[-_])/i.test(name) ||
      (!demo && !stars && !forks && description.length < 40))) return;
  return { name, description, demo, language, topics, stars, forks, pushed: clean(r.pushed_at) };
}

function score(repo: Repository) {
  return (repo.topics.includes("portfolio-featured") ? 30 : 0)
    + (repo.topics.includes("portfolio-experiment") ? 4 : 0)
    + (repo.demo ? 8 : 0) + (repo.description.length >= 40 ? 6 : 0)
    + (repo.language ? 2 : 0) + Math.min(12, 3 * Math.log2(1 + repo.stars + repo.forks))
    + Math.min(4, repo.topics.filter(t => !t.startsWith("portfolio-")).length);
}

export function selectRepositories(repos: Repository[], reserved: string[]) {
  const excluded = new Set(reserved.map(name => name.toLowerCase()));
  const unique = new Map(repos.map(repo => [repo.name.toLowerCase(), repo]));
  const ranked = [...unique.values()].filter(r => !excluded.has(r.name.toLowerCase()))
    .sort((a, b) => score(b) - score(a) || b.pushed.localeCompare(a.pushed) || a.name.localeCompare(b.name));
  const featured = ranked.filter(r => !r.topics.includes("portfolio-experiment") ||
    r.topics.includes("portfolio-featured")).slice(0, Math.max(0, 3 - reserved.length));
  const experiments = ranked.filter(r => !featured.includes(r)).slice(0, 6);
  return { featured, experiments };
}

export async function fetchPublicRepos(request: typeof fetch = fetch) {
  const repos: Repository[] = [];
  const names = new Set<string>();
  // Respect the unauthenticated API budget even if pagination breaks upstream.
  for (let page = 1; page <= 10; page++) {
    const url = "https://api.github.com/users/" + owner + "/repos?type=owner&per_page=100&sort=pushed&page=" + page;
    const response = await request(url, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "Vishal-Raghav-Portfolio" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("GitHub returned " + response.status);
    const rows: unknown = await response.json();
    if (!Array.isArray(rows)) throw new Error("Unexpected GitHub response");
    for (const row of rows) {
      if (row?.private !== false || row?.visibility !== "public" ||
          typeof row.name !== "string" || row.full_name !== owner + "/" + row.name) continue;
      names.add(row.name);
      const repo = readRepo(row);
      if (repo) repos.push(repo);
    }
    if (rows.length < 100) break;
  }
  return { count: names.size, repos };
}

export async function fetchArticles(request: typeof fetch = fetch) {
  const response = await request(feed, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error("Hashnode returned " + response.status);
  const xml = await response.text();
  if (xml.length > 5_000_000 || !xml.includes("<channel>")) throw new Error("Invalid RSS");
  return parseFeed(xml);
}
