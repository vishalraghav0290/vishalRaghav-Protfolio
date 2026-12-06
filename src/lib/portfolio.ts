import { cacheLife } from "next/cache";
import { caseStudies, projectURL, publicProject, type Project } from "./projects";
import { fetchArticles, fetchPublicRepos, selectRepositories } from "./selection";
import snapshot from "./public-snapshot.json";

// Independent cache entries keep a failure on one host from affecting the other.
async function github() {
  "use cache";
  try {
    const result = await fetchPublicRepos();
    cacheLife({ stale: 300, revalidate: 1800, expire: 86400 });
    return result;
  } catch {
    console.warn("GitHub unavailable. Serving public portfolio snapshot.");
    cacheLife({ stale: 60, revalidate: 120, expire: 600 });
    return snapshot.github;
  }
}

async function hashnode() {
  "use cache";
  try {
    const result = await fetchArticles();
    cacheLife({ stale: 300, revalidate: 1800, expire: 86400 });
    return result;
  } catch {
    console.warn("Hashnode unavailable. Serving published article snapshot.");
    cacheLife({ stale: 60, revalidate: 120, expire: 600 });
    return snapshot.articles;
  }
}

export async function portfolio() {
  const [{ repos, count }, articles] = await Promise.all([github(), hashnode()]);
  const { featured, experiments } = selectRepositories(repos, caseStudies.map(p => p.name));
  const projects: Project[] = [
    ...caseStudies.map(({ slug, name, summary, stack, points }) => ({
      name, summary, stack, points, url: projectURL(slug),
    })),
    ...featured.map(publicProject),
  ];
  return { count, projects, experiments, articles };
}
