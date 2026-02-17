import React from "react";
import { ExternalLink } from "lucide-react";

export default function ProjectCard({ title, desc, tech, live }) {
  return (
    <div className="bg-white/80 border border-pink-100 backdrop-blur-xl rounded-2xl shadow-soft p-6 hover:-translate-y-1 transition">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-2 text-sm text-zinc-600">{desc}</p>
        </div>
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-xl border border-pink-100 bg-white hover:bg-pink-50 transition"
          >
            <ExternalLink size={16} />
            Live
          </a>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {tech.map((t, i) => (
          <span
            key={i}
            className="text-xs px-2 py-1 rounded-full bg-pink-50 border border-pink-100 text-zinc-700"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
