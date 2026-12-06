import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies, projectURL } from "@/lib/projects";
import { site } from "@/lib/selection";
import StructuredData from "@/components/StructuredData";

type Study = (typeof caseStudies)[number];

export function studyMetadata({ slug, name, summary, points }: Study): Metadata {
  const url = projectURL(slug);
  const title = name + " — " + summary;
  const description = name + " by Vishal Raghav. " + points[0][1];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, siteName: "Vishal Raghav" },
    twitter: { card: "summary", title, description },
  };
}

export default function ProjectStudy({ project }: { project: Study }) {
  const { name, slug, summary, points, details, stack } = project;
  const url = projectURL(slug);
  return (
    <article className="max-w-3xl mx-auto px-6 md:px-8 py-12 text-slate-600 dark:text-slate-400">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "@id": url + "#software",
        name, url, description: summary,
        author: { "@id": site + "/#person" },
        operatingSystem: ["macOS", "Android"],
        applicationCategory: "UtilitiesApplication",
        featureList: points.map(([, text]) => text),
        mainEntityOfPage: url,
      }} />
      <Link href="/#projects" className="font-mono text-xs text-[#e11d48] hover:underline">← Selected Systems</Link>
      <h1 className="mt-6 text-4xl font-bungee text-slate-950 dark:text-white">{name}</h1>
      <p className="my-3 text-xl font-semibold text-slate-900 dark:text-slate-200">{summary}</p>
      <p className="font-mono text-xs">By Vishal Raghav · {stack.join(" · ")}</p>
      {[details[0], ...points, ...details.slice(1)].map(([heading, text]) => (
        <section key={heading} className="mt-8">
          <h2 className="text-xl font-bold text-slate-950 dark:text-white mb-2">{heading}</h2>
          <p className="leading-relaxed">{text}</p>
        </section>
      ))}
      {caseStudies.filter(p => p.slug !== slug).map(p => (
        <Link key={p.slug} href={"/projects/" + p.slug} className="mt-10 block font-mono text-sm text-[#e11d48] hover:underline">
          {p.name} — {p.summary} ↗
        </Link>
      ))}
    </article>
  );
}
