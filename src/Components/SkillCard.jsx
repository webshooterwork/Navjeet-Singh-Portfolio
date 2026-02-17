import React from "react";

export default function SkillsCard({ title, icons, points }) {
  return (
    <div className="group bg-white/80 border border-pink-100 backdrop-blur-xl rounded-2xl shadow-soft p-6 transition hover:-translate-y-1 hover:border-pink-200">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>

        <div className="flex items-center gap-2">
          {icons?.map((Icon, idx) => (
            <div
              key={idx}
              className="h-9 w-9 rounded-xl border border-pink-100 bg-white flex items-center justify-center shadow-soft
              group-hover:bg-pink-50 transition"
            >
              <Icon size={18} className="opacity-80" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 h-0.5 w-full bg-pink-100 rounded-full overflow-hidden">
        <div className="h-full w-0 bg-pink-300 rounded-full transition-all duration-500 group-hover:w-full" />
      </div>

      <ul className="mt-4 space-y-2 text-zinc-600 text-sm">
        {points.map((p, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-1.5 h-2 w-2 rounded-full bg-pink-300/80" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
