import { ExternalLink, Github } from "lucide-react";

export default function ProjectsCard({ title, subtitle, desc, tech = [], live, github }) {
  return (
    <article className="project-card group rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl p-6
      transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-white font-semibold text-lg">{title}</h3>
          <p className="text-white/60 text-sm mt-1">{subtitle}</p>
        </div>
      </div>

      <p className="mt-4 text-white/70 text-sm leading-relaxed">{desc}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/70"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6 flex gap-3">
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black
            transition hover:opacity-90"
          >
            Live <ExternalLink size={16} />
          </a>
        )}

        {github && (
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-black/20 px-4 py-2 text-sm font-semibold text-white/80
            transition hover:bg-black/30 hover:text-white"
          >
            Code <Github size={16} />
          </a>
        )}
      </div>

      <div className="mt-6 h-0.2 w-0 bg-white/70 transition-all duration-300 group-hover:w-full" />
    </article>
  );
}
