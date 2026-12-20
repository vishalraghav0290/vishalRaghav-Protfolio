// Editorial estimates, not GitHub metrics. Logic (0–4), integrations (0–3),
// and state / failure handling (0–3). See README for the scoring criteria.
export type Rating = [logic: number, integrations: number, state: number];
export function complexity([logic, integrations, state]: Rating) {
  return logic + integrations + state;
}

type Review = {
  rating: Rating;
  name: string;
  summary: string;
  stack: string[];
  points: [string, string][];
  demo?: string;
};

// These entries enrich a public result, never independently nominate a repository.
const reviews = new Map<string, Review>([
  ["flyingaero", {
    rating: [4, 3, 3],
    name: "AeroTrack",
    summary: "Live flight tracking with altitude trails",
    stack: ["TypeScript", "Next.js", "MapLibre GL", "deck.gl", "ADS-B"],
    points: [
      ["Flight paths", "I combined two ADS-B feeds and interpolated positions along great circles so aircraft move smoothly between reports."],
      ["Map rendering", "The GPU draws aircraft silhouettes and trails colored by altitude. Dotted segments show gaps in the data."],
      ["Shared cache", "Nearby map views reuse the same geographic cells. The server refreshes stale cells in the background."],
    ],
  }],
  ["productivityrecoder", {
    rating: [3, 2, 3],
    name: "Habitweft",
    summary: "Habit tracking with flexible weekly goals",
    demo: "https://habitweft.vishalraghav.dev/",
    stack: ["React", "TypeScript", "Vite", "localStorage", "jsPDF"],
    points: [
      ["Weekly goals", "I built a calendar that counts distinct check-in days, even when a week crosses two months. Charts, PDF reports and JSON exports use the same calculation."],
      ["Local profiles", "Each profile keeps its habits, notes, reminders and ratings in the browser."],
    ],
  }],
  ["nexboard", {
    rating: [4, 2, 2],
    name: "NexBoard",
    summary: "A whiteboard for sketches and flowcharts",
    stack: ["React", "TypeScript", "Canvas 2D", "Zustand"],
    points: [
      ["Canvas editing", "I wrote hit tests for shapes and curved arrows so users can select, move and label objects at different zoom levels."],
      ["Drawing history", "The editor supports undo, redo, browser storage and PNG export."],
    ],
  }],
  ["makeithuman", {
    rating: [3, 2, 2],
    name: "MakeItHuman",
    summary: "Editing tools for Word and PDF research papers",
    stack: ["Python", "DOCX", "PDF"],
    points: [
      ["Document integrity", "I added checks that preserve Word citations and leave the original PDF text in place when a revision would overflow."],
    ],
  }],
  ["x-feed-filter", {
    rating: [2, 2, 2],
    name: "X Feed Filter",
    summary: "On-device keyword filters for the For You feed",
    stack: ["TypeScript", "Manifest V3"],
    points: [
      ["Feed filtering", "The extension matches whole words in posts, quotes and reposts and leaves the Following feed alone."],
    ],
  }],
  ["velocity", {
    rating: [2, 2, 1],
    name: "Velocity",
    summary: "An interactive 3D footwear viewer",
    stack: ["React", "Three.js", "React Three Fiber", "glTF"],
    points: [
      ["Product view", "The viewer centers a glTF shoe model and lets visitors rotate it to inspect the details."],
    ],
  }],
]);

export function reviewOf(repoName: string) {
  return reviews.get(repoName.toLowerCase());
}
