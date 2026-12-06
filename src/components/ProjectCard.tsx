import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="p-6 md:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-2xl shadow-[0_4px_16px_-4px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_-8px_rgba(15,23,42,0.08)] transition-all duration-200">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="text-xl font-bold text-slate-950 dark:text-white">{project.name}</h3>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{"// "}{project.summary}</span>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.stack.map(tag => (
              <span key={tag} className="font-mono text-[11px] bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 rounded text-slate-700 dark:text-slate-300">{tag}</span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono flex-shrink-0">
          {project.demo && <>
          <a className="text-slate-900 dark:text-slate-100 hover:text-[#e11d48] dark:hover:text-[#e11d48] transition-colors inline-flex items-center gap-1 font-semibold" href={project.demo} rel="noopener noreferrer" target="_blank">
            Live Demo <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
          </a>
            <span className="text-slate-300 dark:text-slate-700">•</span>
          </>}
          <a className="text-slate-900 dark:text-slate-100 hover:text-[#e11d48] dark:hover:text-[#e11d48] transition-colors inline-flex items-center gap-1 font-semibold" href={project.url} rel="noopener noreferrer" target="_blank">
            {project.code ? "Code" : "Project details"} <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
          </a>
        </div>
      </div>
      <ul className="space-y-2.5 text-slate-600 dark:text-slate-400 text-[14px] leading-relaxed">
        {project.points.map(([label, text], i) => (
        <li key={i} className="flex items-start gap-2.5">
          <span className="text-[#e11d48] font-bold mt-0.5">›</span>
          <span><strong className="text-slate-900 dark:text-white font-semibold">{label}</strong> {text}</span>
        </li>
        ))}
      </ul>
    </div>
  );
}
