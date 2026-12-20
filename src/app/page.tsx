import Link from 'next/link';
import Image from 'next/image';
import ArchitectureNotes from '@/components/ArchitectureNotes';

import { portfolio } from "@/lib/portfolio";
import { publication, site } from "@/lib/selection";
import StructuredData from "@/components/StructuredData";
import ProjectCard from "@/components/ProjectCard";

export const instant = false;

export default async function Home() {
  const { count, projects, articles, experiments, recent } = await portfolio();
  const notes = articles.map(({ title, link, publishedAt }) => ({
    title, link, published: true,
    date: new Date(publishedAt).toLocaleDateString("en-US", {
      year: "numeric", month: "short", day: "2-digit", timeZone: "UTC",
    }),
  }));

  const work = [
    ...projects.map(({ name, url }) => ({ name, url })),
    ...experiments.map(({ name, url }) => ({ name, url })),
  ];
  const person = { "@id": site + "/#person" };

  return (
    <div className="w-full max-w-[1480px] mx-auto px-6 md:px-8 ">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ProfilePage", "@id": site + "/#profilepage", url: site,
            name: "Vishal Raghav — Engineering Portfolio", mainEntity: person,
            isPartOf: { "@id": site + "/#website" },
            mentions: articles.map(({ title, link, publishedAt }) => ({
              "@type": "BlogPosting", headline: title, url: link, datePublished: publishedAt, author: person,
            })),
          },
          {
            "@type": "ItemList", name: "Selected projects and experiments",
            itemListElement: work.map(({ name, url }, i) => ({
              "@type": "ListItem", position: i + 1, name, url,
            })),
          },
        ],
      }} />
      {/* HERO SECTION */}
      <section className="pt-6 pb-10 lg:pb-20 border-b border-slate-200/90 dark:border-slate-800">
        <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-16 items-start justify-between">
          {/* Narrative Column */}
          <div className="flex-1 max-w-[1200px]">
            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bungee text-slate-950 dark:text-white tracking-[-0.035em] leading-[1.08] mb-5">
              Hey, I am Vishal <span className="text-transparent bg-clip-text bg-gradient-to-r font-[large]"></span>
            </h1>
            {/* Punchy Tagline */}
            <p className="text-lg sm:text-[21px] text-[#e11d48] dark:text-slate-200 font-passero text-[25px] leading-[1.1] tracking-tight mb-5">
              I build tools for the web, macOS and Android.
            </p>
            {/* Accent Tokens */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm font-mono text-[11px] text-slate-700 dark:text-slate-300">Cross-platform apps</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm font-mono text-[11px] text-slate-700 dark:text-slate-300">Web graphics</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm font-mono text-[11px] text-slate-700 dark:text-slate-300">TypeScript</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm font-mono text-[11px] text-slate-700 dark:text-slate-300">React</span>
            </div>
            {/* Deep Body Bio */}
            <div className="space-y-4 text-slate-600 dark:text-slate-400 font-inter text-[15px] leading-relaxed">
              <p>
                I’m a <strong className="text-slate-900 dark:text-white font-semibold">Software Development Engineer</strong> based in Jaipur. My projects range from tracking aircraft on a live map to sharing files and input devices between a Mac and an Android phone.
              </p>
              {recent.length > 0 && (
                <div className="space-y-1">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">Recent work</p>
                  {recent.map(project => (
                    <p key={project.url}>
                      <a className="font-medium text-slate-900 dark:text-white underline decoration-[#e11d48] underline-offset-4 hover:text-[#e11d48]" href={project.demo ?? project.url} target="_blank" rel="noopener noreferrer">{project.name}</a>
                      {" — "}{project.summary}
                    </p>
                  ))}
                </div>
              )}
              <p>
                Previously engineered scalable web services and distributed architectures for high-throughput platforms including <strong className="text-slate-800 dark:text-slate-200 font-semibold">MrManager</strong> and <strong className="text-slate-800 dark:text-slate-200 font-semibold">DigiVikreta</strong>. Drove page load reductions by <span className="font-mono text-[#e11d48] font-bold">+40%</span> via memoized AST parsing, intelligent code splitting, and zero-bundle static shells.
              </p>
            </div>
            {/* Social Pill Matrix */}
            <div className="flex flex-wrap items-center gap-2.5 pt-8">
              <Link className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm text-slate-800 dark:text-slate-200 font-mono text-xs transition-all hover:bg-slate-50 dark:hover:bg-slate-700 hover:shadow" href="/resume">Résumé ↗︎</Link>
              <a className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm text-slate-800 dark:text-slate-200 font-mono text-xs transition-all hover:bg-slate-50 dark:hover:bg-slate-700 hover:shadow" href="https://github.com/vishalraghav0290" rel="noopener noreferrer" target="_blank">
                <span>GitHub</span>
                <span className="text-slate-500 dark:text-slate-400 font-normal">({count} repos)</span>
              </a>
              <a className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm text-slate-800 dark:text-slate-200 font-mono text-xs transition-all hover:bg-slate-50 dark:hover:bg-slate-700 hover:shadow" href="https://www.linkedin.com/in/vishal-raghav-dev/" rel="noopener noreferrer" target="_blank">
                <span>LinkedIn</span>
                <span className="text-slate-500 dark:text-slate-400 font-normal">(network)</span>
              </a>
              <a className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm text-slate-800 dark:text-slate-200 font-mono text-xs transition-all hover:bg-slate-50 dark:hover:bg-slate-700 hover:shadow" href="https://x.com/vishalRaghav666" rel="noopener noreferrer" target="_blank">
                <span>X / Twitter</span>
                <span className="text-slate-500 dark:text-slate-400 font-normal">(@vishalRaghav666)</span>
              </a>
              <a className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm text-slate-800 dark:text-slate-200 font-mono text-xs transition-all hover:bg-slate-50 dark:hover:bg-slate-700 hover:shadow" href={publication} rel="noopener noreferrer" target="_blank">
                <span>Hashnode</span>
                <span className="text-slate-500 dark:text-slate-400 font-normal">(notes)</span>
              </a>
              <div className="inline-flex items-center gap-2 h-8 px-3.5 rounded-full bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-mono text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>let me help you solve your problems ;)</span>
              </div>
            </div>
          </div>
          {/* Studio Portrait Avatar Card */}
          <div className="flex-shrink-0 w-full sm:w-auto flex flex-col items-center lg:items-end">
            <div className="w-full max-w-80 aspect-square sm:w-96 sm:max-w-none rounded-2xl overflow-hidden shadow-sm">
              <Image
                width={384}
                height={384}
                sizes="(min-width: 640px) 384px, 320px"
                preload
                alt="Vishal Raghav"
                className="w-full h-full object-cover"
                src="/img.jpeg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE WORK & ARCHITECTURE GRID */}
      <section className="pt-10 lg:py-20 border-b border-slate-200/90 dark:border-slate-800" id="architecture">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-10 gap-2">
          <div>
            <div className="font-mono text-xs tracking-wider text-[#e11d48] uppercase font-bold mb-1">Taxonomy</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white tracking-tight">Explore Work &amp; Architecture</h2>
          </div>
          <p className="font-mono text-xs text-slate-500 dark:text-slate-400">Everything I build, write, optimize, and engineer in the open.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1 */}
          <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.08)] rounded-xl transition-all duration-200 flex flex-col justify-between group hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] tracking-widest text-slate-500 dark:text-slate-400 uppercase font-semibold">Selected work</span>
                <span className="font-mono text-xs text-[#e11d48] font-bold bg-rose-50 dark:bg-rose-950/30 px-1.5 py-0.5 rounded border border-rose-100 dark:border-rose-900">{String(projects.length).padStart(2, "0")}</span>
              </div>
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#e11d48] transition-colors">Featured Projects</h3>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">{projects.map(p => p.name).join(" · ")}</p>
            </div>
            <a className="mt-6 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#e11d48] inline-flex items-center gap-1 transition-colors" href="#projects">
              View projects <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
          {/* Card 2 */}
          <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.08)] rounded-xl transition-all duration-200 flex flex-col justify-between group hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] tracking-widest text-slate-500 dark:text-slate-400 uppercase font-semibold">Experiments</span>
                <span className="font-mono text-xs text-[#e11d48] font-bold bg-rose-50 dark:bg-rose-950/30 px-1.5 py-0.5 rounded border border-rose-100 dark:border-rose-900">{String(experiments.length).padStart(2, "0")}</span>
              </div>
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#e11d48] transition-colors">Pinned Experiments</h3>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">{experiments.slice(0, 3).map(p => p.name).join(" · ")}</p>
            </div>
            <a className="mt-6 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#e11d48] inline-flex items-center gap-1 transition-colors" href="#experiments">
              View experiments <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
          {/* Card 3 */}
          <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.08)] rounded-xl transition-all duration-200 flex flex-col justify-between group hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] tracking-widest text-slate-500 dark:text-slate-400 uppercase font-semibold">OPEN SOURCE</span>
                <span className="font-mono text-xs text-[#e11d48] font-bold bg-rose-50 dark:bg-rose-950/30 px-1.5 py-0.5 rounded border border-rose-100 dark:border-rose-900">{count}</span>
              </div>
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#e11d48] transition-colors">Public Repositories</h3>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">Browse the source code, release notes and setup guides on GitHub.</p>
            </div>
            <a className="mt-6 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#e11d48] inline-flex items-center gap-1 transition-colors" href="https://github.com/vishalraghav0290?tab=repositories" target="_blank" rel="noopener noreferrer">
              View repositories <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
          {/* Card 4 */}
          <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.08)] rounded-xl transition-all duration-200 flex flex-col justify-between group hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] tracking-widest text-slate-500 dark:text-slate-400 uppercase font-semibold">Study</span>
                <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-900/30 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">Computer Science</span>
              </div>
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#e11d48] transition-colors">Education</h3>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">A summary of my educational journey and academic achievements.</p>
            </div>
            <Link className="mt-6 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#e11d48] inline-flex items-center gap-1 transition-colors" href="/education">
              View details <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          {/* Card 5 */}
          <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.08)] rounded-xl transition-all duration-200 flex flex-col justify-between group hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] tracking-widest text-slate-500 dark:text-slate-400 uppercase font-semibold">RUNTIME &amp; OPS</span>
                <span className="font-mono text-xs text-[#e11d48] font-bold bg-rose-50 dark:bg-rose-950/30 px-1.5 py-0.5 rounded border border-rose-100 dark:border-rose-900">04</span>
              </div>
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#e11d48] transition-colors">Tooling &amp; Infra</h3>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">Bun runtime, Dockerized micro-deployments, and automated CI/CD.</p>
            </div>
            <a className="mt-6 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#e11d48] inline-flex items-center gap-1 transition-colors" href="https://github.com/vishalraghav0290" target="_blank" rel="noopener noreferrer">
              View tooling <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
          {/* Card 6 */}
          <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.08)] rounded-xl transition-all duration-200 flex flex-col justify-between group hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] tracking-widest text-slate-500 dark:text-slate-400 uppercase font-semibold">Knowelege</span>
                <span className="font-mono text-xs text-[#e11d48] font-bold bg-rose-50 dark:bg-rose-950/30 px-1.5 py-0.5 rounded border border-rose-100 dark:border-rose-900">05</span>
              </div>
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#e11d48] transition-colors">Learning&amp;Notes</h3>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">The list of rescourses that help me to coding & problem solving; Kudos to all. </p>
            </div>
            <Link className="mt-6 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#e11d48] inline-flex items-center gap-1 transition-colors" href="/learning">
              View learning <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          {/* Card 7 */}
          <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.08)] rounded-xl transition-all duration-200 flex flex-col justify-between group hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] tracking-widest text-slate-500 dark:text-slate-400 uppercase font-semibold">APPLICATIONS</span>
                <span className="font-mono text-xs text-[#e11d48] font-bold bg-rose-50 dark:bg-rose-950/30 px-1.5 py-0.5 rounded border border-rose-100 dark:border-rose-900">02</span>
              </div>
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#e11d48] transition-colors">Platform Work</h3>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">MrManager and DigiVikreta high-concurrency client-facing services.</p>
            </div>
            <Link className="mt-6 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#e11d48] inline-flex items-center gap-1 transition-colors" href="/platform-work">
              View platforms <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          {/* Card 8 */}
          <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.08)] rounded-xl transition-all duration-200 flex flex-col justify-between group hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] tracking-widest text-slate-500 dark:text-slate-400 uppercase font-semibold">Resume</span>
                <span className="font-mono text-xs text-[#e11d48] font-bold bg-rose-50 dark:bg-rose-950/30 px-1.5 py-0.5 rounded border border-rose-100 dark:border-rose-900">01</span>
              </div>
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#e11d48] transition-colors">Resume</h3>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">Read my experience, skills and selected projects or download the one-page PDF.</p>
            </div>
            <Link className="mt-6 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#e11d48] inline-flex items-center gap-1 transition-colors" href="/resume">
              View résumé <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED SYSTEMS & REPOSITORIES */}
      <section className="scroll-mt-12 py-20 border-b border-slate-200/90 dark:border-slate-800" id="projects">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-10 gap-2">
          <div>
            <div className="font-mono text-xs tracking-wider text-[#e11d48] uppercase font-bold mb-1">Selected Systems</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white tracking-tight">Featured Projects</h2>
          </div>
          <a className="font-mono text-xs text-[#e11d48] hover:underline inline-flex items-center gap-1 font-semibold" href="https://github.com/vishalraghav0290?tab=repositories" rel="noopener noreferrer" target="_blank">
            View all {count} on GitHub ↗︎
          </a>
        </div>
        <div className="space-y-6">
          {projects.map(project => <ProjectCard key={project.url} project={project} />)}
        </div>
      </section>

      {/* TWO COLUMN: ARCHITECTURE NOTES VS PINNED EXPERIMENTS */}
      <section className="py-20 border-b border-slate-200/90 dark:border-slate-800" id="notes">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14">
          {/* Left: Recent Architecture Notes */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-slate-950 dark:text-white tracking-tight">Architecture Notes & Engineering Insights</h3>
              <a className="font-mono text-xs text-[#e11d48] hover:underline font-semibold" href={publication} rel="noopener noreferrer" target="_blank">All notes ↗</a>
            </div>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-6">Concise engineering maxims, benchmarks, and mental models.</p>
            <ArchitectureNotes notes={notes} />
          </div>
          {/* Right: Pinned Repositories / Experiments */}
          <div className="min-w-0 scroll-mt-24" id="experiments">
            <div className="flex items-center flex-wrap justify-between gap-2 mb-2">
              <h3 className="text-xl font-bold text-slate-950 dark:text-white tracking-tight">Pinned Experiments</h3>
              <a className="font-mono text-xs text-[#e11d48] hover:underline font-semibold" href="https://github.com/vishalraghav0290?tab=repositories" rel="noopener noreferrer" target="_blank">All repositories ↗︎</a>
            </div>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-6">Selected by technical complexity, with newer work first in each group.</p>
            <ul className="space-y-3 font-mono text-xs">
              {experiments.map(repo => (
                <li key={repo.url} className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm transition-all">
                  <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1.5">
                    <a className="font-semibold text-slate-900 dark:text-slate-100 hover:underline hover:text-[#e11d48] [overflow-wrap:anywhere]" href={repo.url} aria-label={repo.name + " on GitHub"} rel="noopener noreferrer" target="_blank">{repo.name}</a>
                    <span className="text-slate-500 dark:text-slate-400" aria-label={repo.stars + " GitHub stars"}>★ {repo.stars}</span>
                    <div className="flex items-center gap-2.5 ml-auto">
                      {repo.demo && <a aria-label={"Open " + repo.name + " demo"} className="font-semibold text-rose-700 dark:text-rose-400 hover:underline" href={repo.demo} rel="noopener noreferrer" target="_blank">Demo ↗︎</a>}
                      {repo.language && <span className="text-slate-600 dark:text-slate-300 text-[10px] bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded">{repo.language}</span>}
                    </div>
                  </div>
                  {repo.description && <p className="mt-1.5 font-sans text-[13px] leading-5 text-slate-600 dark:text-slate-400 [overflow-wrap:anywhere]">{repo.description}</p>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TECHNICAL ARSENAL & TOOLCHAIN MATRIX */}
      <section className="py-20 border-b border-slate-200/90 dark:border-slate-800">
        <div className="mb-10">
          <div className="font-mono text-xs tracking-wider text-[#e11d48] uppercase font-bold mb-1">Architecture Stack</div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white tracking-tight">Engineering Competencies &amp; Toolchain</h2>
          <p className="font-mono text-xs text-slate-500 dark:text-slate-400 mt-1">Engineered for high concurrency, 60 FPS spatial graphics, and resilient infrastructure.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Column 1 */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="material-symbols-outlined text-[#e11d48] text-[22px]">layers</span>
              <h4 className="text-base font-bold text-slate-950 dark:text-white">Frontend &amp; Core</h4>
            </div>
            <div className="space-y-2 text-slate-600 dark:text-slate-400 text-[13px]">
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">Frameworks:</strong> Next.js (App Router), React 18</p>
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">Languages:</strong> TypeScript, ESNext, Web APIs</p>
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">State:</strong> Redux Toolkit, Recoil, CRDT sync</p>
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">Styling:</strong> Tailwind CSS, CSS Custom Properties</p>
            </div>
          </div>
          {/* Column 2 */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="material-symbols-outlined text-[#e11d48] text-[22px]">deployed_code</span>
              <h4 className="text-base font-bold text-slate-950 dark:text-white">3D Graphics &amp; GPU</h4>
            </div>
            <div className="space-y-2 text-slate-600 dark:text-slate-400 text-[13px]">
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">APIs:</strong> WebGPU, WebGL2, Canvas API</p>
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">Engines:</strong> Three.js, React Three Fiber, Drei</p>
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">Shaders:</strong> WGSL, GLSL custom passes</p>
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">Motion:</strong> GSAP ScrollTrigger, Lenis Scroll</p>
            </div>
          </div>
          {/* Column 3 */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="material-symbols-outlined text-[#e11d48] text-[22px]">dns</span>
              <h4 className="text-base font-bold text-slate-950 dark:text-white">Backend &amp; Distributed</h4>
            </div>
            <div className="space-y-2 text-slate-600 dark:text-slate-400 text-[13px]">
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">Runtimes:</strong> Node.js, Bun (high throughput)</p>
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">Streaming:</strong> WebSockets, Server-Sent Events</p>
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">APIs:</strong> RESTful APIs, RPC protocols</p>
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">Data:</strong> Eventual consistency, CRDT stores</p>
            </div>
          </div>
          {/* Column 4 */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="material-symbols-outlined text-[#e11d48] text-[22px]">terminal</span>
              <h4 className="text-base font-bold text-slate-950 dark:text-white">Infra &amp; Operations</h4>
            </div>
            <div className="space-y-2 text-slate-600 dark:text-slate-400 text-[13px]">
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">Containers:</strong> Docker, multi-stage builds</p>
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">CI/CD:</strong> GitHub Actions automated pipelines</p>
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">VCS:</strong> Git, trunk-based delivery</p>
              <p><strong className="text-slate-800 dark:text-slate-200 font-medium">Systems:</strong> Linux environments, memory telemetry</p>
            </div>
          </div>
        </div>
      </section>

      {/* PAPERS & INSPIRATION (ARPIT-STYLE INDEX BAR) */}
      {/* <section className="p-6 md:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div className="text-lg font-bold text-slate-950 dark:text-white tracking-tight">Foundational Architecture Readings</div>
          <div className="font-mono text-xs text-slate-500 dark:text-slate-400">Systems • GPU • Runtimes</div>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          <a className="py-3.5 flex items-center justify-between text-slate-700 dark:text-slate-300 hover:text-[#e11d48] dark:hover:text-[#e11d48] transition-colors text-sm group" href="#">
            <span className="font-medium group-hover:translate-x-1 transition-transform">Conflict-Free Replicated Data Types: Synchronizing Spatial State at Scale</span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">CRDTs / Architecture ↗</span>
          </a>
          <a className="py-3.5 flex items-center justify-between text-slate-700 dark:text-slate-300 hover:text-[#e11d48] dark:hover:text-[#e11d48] transition-colors text-sm group" href="#">
            <span className="font-medium group-hover:translate-x-1 transition-transform">WebGPU Memory Hierarchy: Structuring Uniform Buffers for Zero Cache Stalls</span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">GPU / WGSL ↗</span>
          </a>
          <a className="py-3.5 flex items-center justify-between text-slate-700 dark:text-slate-300 hover:text-[#e11d48] dark:hover:text-[#e11d48] transition-colors text-sm group" href="#">
            <span className="font-medium group-hover:translate-x-1 transition-transform">Zero-Bundle Static Hydration: Offloading Compute from Edge to Browser Core</span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">React / RSC ↗</span>
          </a>
        </div>
      </section> */}
    </div>
  );
}
