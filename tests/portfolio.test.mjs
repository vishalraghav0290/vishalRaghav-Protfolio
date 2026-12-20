import test from "node:test";
import assert from "node:assert/strict";
import { fetchArticles, fetchPublicRepos, owner, parseFeed, publication, readRepo, selectRepositories } from "../src/lib/selection.ts";

function row(name, extra = {}) {
  return { name, full_name: owner + "/" + name, private: false, visibility: "public",
    size: 100, language: "Swift", description: "Local file transfers between explicitly paired devices", ...extra };
}

test("filters out private, unowned, hidden, forked and non-project repositories", () => {
  for (const fields of [{ private: true }, { visibility: "internal" }, { visibility: undefined },
    { full_name: "other/product" }, { fork: true }, { archived: true }, { disabled: true },
    { size: 0 }, { is_template: true }, { topics: ["portfolio-hidden", "portfolio-featured"] },
    { description: "" }]) assert.equal(readRepo(row("product", fields)), undefined);
  for (const name of [owner, "vishalRaghav-Protfolio", "tutorial-1", "../escape"]) {
    assert.equal(readRepo(row(name)), undefined);
  }
  assert.equal(readRepo(row("product", { homepage: "javascript:alert(1)" })).demo, undefined);
});

test("prioritizes featured work and keeps the sections bounded and disjoint", () => {
  const repos = Array.from({ length: 16 }, (_, i) => readRepo(row("app" + i, { stargazers_count: i })));
  const pick = readRepo(row("pick", { topics: ["portfolio-featured"] }));
  const experiment = readRepo(row("experiment", { topics: ["portfolio-experiment"], stargazers_count: 99 }));
  const result = selectRepositories([...repos, pick, pick, experiment, readRepo(row("macDROP"))], ["MacDrop", "CrossFlow"]);
  assert.deepEqual(result.featured, [pick]);
  assert.equal(result.experiments.length, 6);
  assert.ok(result.experiments.includes(experiment));
  assert.ok(!result.experiments.includes(pick));
  assert.equal(selectRepositories([experiment], []).featured.length, 0);
  assert.equal(selectRepositories(repos, []).featured.length, 3);
});

test("breaks ties by push date and excludes case study duplicates", () => {
  const repos = ["a", "b", "CrossFlow"].map((name, i) => readRepo(row(name, { pushed_at: "2026-01-0" + (i+1) })));
  assert.deepEqual(selectRepositories(repos, ["crossflow"]).featured.map(r => r.name), ["b", "a"]);
});

test("paginates public owner results and counts unique public names only", async () => {
  const pages = [];
  const result = await fetchPublicRepos(async (url, options) => {
    assert.equal(options.headers.Authorization, undefined);
    pages.push(new URL(url).searchParams.get("page"));
    return Response.json(pages.length === 1 ? Array.from({length: 100}, (_, i) => row("a" + i)) :
      [row("a1"), row("new"), row("hidden", {private: true}), row("archive", {archived: true})]);
  });
  assert.deepEqual(pages, ["1", "2"]);
  assert.equal(result.count, 102);
  assert.ok(result.repos.some(r => r.name === "new"));
  assert.ok(result.repos.every(r => !["archive", "hidden"].includes(r.name)));
});

const item = (path, day, title = "A &amp; B") =>
  "<item><title>" + title + "</title><link>" + path + "</link><pubDate>" + day + " Dec 2026 12:00:00 GMT</pubDate></item>";
const rss = (...rows) => "<rss><channel>" + rows.join("") + "</channel></rss>";

test("reads entities and CDATA, sorts and deduplicates valid publication links", () => {
  const posts = parseFeed(rss(item(publication + "/one", 1), item(publication + "/two", 2),
    item(publication + "/one?ref=rss", 3, "<![CDATA[Graphs & <Sets>]]>"),
    item(publication + ".example.com/other", 4), item("javascript:alert(1)", 5), item(publication + "/bad", 40)));
  assert.deepEqual(posts.map(p => p.title), ["Graphs & <Sets>", "A & B"]);
  assert.equal(posts[0].link, publication + "/one");
  assert.equal(posts[0].publishedAt, "2026-12-03T12:00:00.000Z");
  assert.equal(parseFeed(rss(...Array.from({length: 9}, (_, i) => item(publication + "/" + i, i + 1)))).length, 6);
});

test("refuses malformed XML, DTDs, error pages and upstream failures", async () => {
  assert.throws(() => parseFeed("<rss><channel></rss>"));
  assert.throws(() => parseFeed("<!DOCTYPE rss>" + rss()));
  await assert.rejects(fetchArticles(async () => new Response("<html/>")));
  await assert.rejects(fetchArticles(async () => new Response("", {status: 503})));
  await assert.rejects(fetchPublicRepos(async () => new Response("", {status: 429})));
  await assert.rejects(fetchPublicRepos(async () => Response.json({})));
});

test("the public snapshot and live data use product names without losing source URLs", async () => {
  const { selectWork } = await import("../src/lib/projects.ts");
  const { default: snapshot } = await import("../src/lib/public-snapshot.json", { with: { type: "json" } });
  const { projects, experiments, recent } = selectWork(snapshot.github.repos);
  assert.deepEqual(projects.map(p => p.name), ["AeroTrack", "MacDrop", "CrossFlow"]);
  assert.deepEqual(experiments.map(p => p.name), ["Habitweft", "NexBoard", "MakeItHuman", "X Feed Filter", "Velocity"]);
  assert.deepEqual(recent.map(p => p.name), ["Habitweft", "NexBoard"]);
  assert.deepEqual([...projects, ...experiments].map(p => p.score), [10, 9, 9, 8, 8, 7, 6, 5]);
  assert.equal(new Set([...projects, ...experiments].map(p => p.url)).size, 8);
  assert.equal(experiments[0].demo, "https://habitweft.vishalraghav.dev/");
  assert.ok(experiments[0].url.endsWith("/ProductivityRecoder"));
  assert.ok(projects[0].code.endsWith("/FlyingAero"));
  assert.ok(projects.slice(1).every(p => !p.code && p.url.includes("/projects/")));
  const live = selectWork([readRepo(row("ProductivityRecoder", { description: null }))]);
  assert.equal(live.recent[0].name, "Habitweft");
  assert.equal(live.recent[0].demo, "https://habitweft.vishalraghav.dev/");
  assert.equal(readRepo(row("ProductivityRecoder", { private: true })), undefined);
  assert.equal(readRepo(row("ProductivityRecoder", { topics: ["portfolio-hidden"] })), undefined);
  assert.deepEqual(selectWork([]).experiments, []);
});

test("engineering complexity outranks stars, recency breaks ties and new work can surface", () => {
  const app = (name, score, pushed, stars = 0) => readRepo(row(name, {
    topics: ["portfolio-experiment", "portfolio-complexity-" + score],
    pushed_at: pushed, stargazers_count: stars,
  }));
  const repos = [app("popular", 2, "2026-11-01", 2000), app("first", 10, "2026-01-01"),
    app("older", 9, "2026-02-01"), app("newer", 9, "2026-03-01"), app("fourth", 7, "2026-04-01"),
    app("fifth", 6, "2026-05-01"), app("sixth", 5, "2026-06-01")];
  const names = input => selectRepositories(input, []).experiments.map(p => p.name);
  assert.deepEqual(names(repos), ["first", "newer", "older", "fourth", "fifth", "sixth"]);
  const fresh = readRepo(row("new-release", { topics: ["portfolio-experiment"], pushed_at: "2026-12-01" }));
  assert.deepEqual(names([...repos, fresh]), ["first", "newer", "older", "fourth", "fifth", "new-release"]);
});

test("the site exclusion survives new tags, later pushes and stale snapshots", () => {
  const tags = ["portfolio-featured", "portfolio-complexity-10"];
  assert.equal(readRepo(row("Still-In", { topics: tags })), undefined);
  const stale = { ...readRepo(row("example")), name: "still-in", pushed: "2027-01-01", topics: tags };
  assert.deepEqual(selectRepositories([stale], []), { featured: [], experiments: [] });
});
