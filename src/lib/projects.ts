import { owner, rating, selectRepositories, site, type Repository } from "./selection.ts";
import { complexity, reviewOf, type Rating } from "./reviews.ts";

export type Project = {
  name: string;
  summary: string;
  stack: string[];
  points: [string, string][];
  url: string;
  score?: number;
  demo?: string;
  code?: string;
};

// Approved public descriptions only. Never fetch, infer or link to private repositories.
export const caseStudies = [
  {
    slug: "macdrop",
    rating: [3, 3, 3],
    name: "MacDrop",
    summary: "Encrypted Wi-Fi file transfer between Mac and Android",
    stack: ["SwiftUI", "Kotlin", "Bonjour", "TLS", "SHA-256"],
    points: [
      ["File transfer", "Send one file up to 10 GiB in either direction over a private Wi-Fi network. Drag a file from Finder or select it on Android."],
      ["Device verification", "Compare the fingerprint on both screens and enter a one-time code. The recipient approves the filename and size before the transfer begins."],
      ["Storage", "MacDrop streams data onto the destination volume and checks its SHA-256 digest before making the completed file visible."],
    ],
    details: [
      ["When to use MacDrop", "I built MacDrop for moving large local files between an Apple Silicon Mac and an Android phone without a cable or a cloud relay. Both devices run MacDrop. It uses its own transfer protocol and cannot receive Apple AirDrop requests."],
      ["How a transfer works", "The Android app announces a temporary service on the local network. The Mac finds it through Bonjour. On Android, accepted files appear in Downloads/MacDrop. On the Mac, the recipient chooses an unused destination in Finder."],
      ["What I tested", "The macOS application sent 10 GiB over an encrypted loopback connection with a simulated phone. Android’s transfer engine also processed a generated 10 GiB stream. These software tests establish file handling at the limit. Physical Wi-Fi throughput still needs measurement."],
    ],
  },
  {
    slug: "crossflow",
    rating: [4, 3, 2],
    name: "CrossFlow",
    summary: "Share a Mac keyboard and mouse with an Android phone",
    stack: ["SwiftUI", "Kotlin", "Core Graphics", "scrcpy", "UHID"],
    points: [
      ["Independent screens", "Use a Mac keyboard and mouse on an Android phone while the phone continues to display its own apps."],
      ["Switching", "Choose a Mac display and an exposed edge, or use a shortcut. Control–Option–Escape returns control to the Mac."],
      ["Connectivity", "Input uses an approved USB connection. A separate Wi-Fi channel handles consent-based file transfers up to 1 GiB."],
    ],
    details: [
      ["Why I built CrossFlow", "I wanted to use a MacBook, an external monitor and a physical Android phone together without mirroring the phone. CrossFlow lets the user choose which side of the display leads to the phone and avoids triggering a switch between adjacent Mac monitors."],
      ["How input reaches Android", "The Mac checks the selected USB connection before starting scrcpy in control-only mode. The phone requires explicit USB debugging approval. Android handles the virtual mouse and keyboard through UHID. Video and audio streaming stay off."],
      ["Current limits", "The control window may need a focus click. Relative mouse movements cannot reliably identify the phone’s screen edge, so return uses the Mac shortcut. Physical testing on a MacBook M4 and Galaxy A35 is pending."],
    ],
  },
] satisfies (Omit<Project, "url"> & { slug: string; rating: Rating; details: [string, string][] })[];

export function projectURL(slug: string) {
  return site + "/projects/" + slug;
}

export function repoURL(name: string) {
  return "https://github.com/" + owner + "/" + encodeURIComponent(name);
}

export function publicProject(repo: Repository): Project {
  const topics = repo.topics.filter(t => !t.startsWith("portfolio-") && t !== repo.language.toLowerCase());
  const code = repoURL(repo.name);
  const review = reviewOf(repo.name);
  if (review) {
    const { name, summary, stack, points } = review;
    return { name, summary, stack, points, code, url: code, demo: review.demo ?? repo.demo, score: rating(repo) };
  }
  const parts = repo.description.split(/ (?=[A-Z][^.:]{1,32}: )/);
  return {
    name: repo.name,
    score: rating(repo),
    summary: repo.language ? repo.language + " project on GitHub" : "Open source project",
    stack: [repo.language, ...topics].filter(Boolean).slice(0, 5),
    points: parts.slice(0, 3).map(part => {
      const match = /^([^.:]{1,32}): (.+)$/.exec(part);
      return match ? [match[1], match[2]] : ["Overview", part || "Explore the implementation on GitHub."];
    }),
    code,
    demo: repo.demo,
    url: code,
  };
}

export function selectWork(repos: Repository[]) {
  const { featured, experiments } = selectRepositories(repos, caseStudies.map(p => p.name));
  const projects: Project[] = [
    ...caseStudies.map(({ slug, name, summary, stack, points, rating }) => ({
      name, summary, stack, points, url: projectURL(slug), score: complexity(rating),
    })),
    ...featured.map(publicProject),
  ];
  projects.sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
  const pins = experiments.map(repo => ({
    ...publicProject(repo),
    stars: repo.stars,
    language: repo.language,
    description: reviewOf(repo.name)?.summary ?? repo.description,
  }));
  const recent = [...featured, ...experiments]
    .filter(repo => reviewOf(repo.name))
    .sort((a, b) => b.pushed.localeCompare(a.pushed))
    .slice(0, 2)
    .map(publicProject);
  return { projects, experiments: pins, recent };
}
