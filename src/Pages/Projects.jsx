import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Github } from "lucide-react";
import Navbar from "../Components/Navbar";

gsap.registerPlugin(ScrollTrigger);

// Small helper card (same file for easy copy-paste)
function ProjectCard({ title, subtitle, desc, tech = [], live, github }) {
  return (
    <article
      className="project-card group rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl p-6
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

      <div className="mt-6 flex flex-wrap gap-3">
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

      <div className="mt-6 h-0.5 w-0 bg-white/70 transition-all duration-300 group-hover:w-full" />
    </article>
  );
}

export default function Projects() {
  const wrapRef = useRef(null);

  const projects = [
    {
      title: "Portfolio Website",
      subtitle: "Premium UI + animations",
      desc: "A clean portfolio with modern layout, responsive design, and smooth motion.",
      tech: ["React", "Tailwind", "GSAP"],
      live: "https://example.com",
      github: "https://github.com/example",
    },
    {
      title: "E-commerce Store",
      subtitle: "Products + cart + UI",
      desc: "End-to-end store experience with clean UI and scalable structure.",
      tech: ["MERN", "API", "Auth"],
      live: "https://example.com",
      github: "https://github.com/example",
    },
    {
      title: "Institution Website",
      subtitle: "Fast + SEO ready",
      desc: "Professional site for an institute with sections, forms, and performance focus.",
      tech: ["React", "UI", "SEO"],
      live: "https://example.com",
      github: "https://github.com/example",
    },
    {
      title: "Startup Landing",
      subtitle: "High-converting layout",
      desc: "Landing page designed for conversions with premium sections and micro-interactions.",
      tech: ["React", "Tailwind"],
      live: "https://example.com",
      github: "https://github.com/example",
    },
    {
      title: "Dashboard UI",
      subtitle: "Components + pages",
      desc: "A dashboard interface with modular components and smooth transitions.",
      tech: ["React", "UI"],
      live: "https://example.com",
      github: "https://github.com/example",
    },
    {
      title: "GSAP Showcase",
      subtitle: "ScrollTrigger demos",
      desc: "A collection of clean animations focused on premium motion and UX.",
      tech: ["GSAP", "ScrollTrigger"],
      live: "https://example.com",
      github: "https://github.com/example",
    },
  ];

  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const title = root.querySelector(".projects-title");
      const cards = gsap.utils.toArray(".project-card");

      // Title reveal (clean)
      gsap.fromTo(
        title,
        { y: 14, opacity: 0, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: title, start: "top 85%" },
        }
      );

      // Set initial state for cards (professional: subtle)
      cards.forEach((card, i) => {
        // Optional: tiny drift based on column (desktop grid looks natural)
        const colDrift = [-18, 0, 18][i % 3] ?? 0;
        gsap.set(card, { y: 18, opacity: 0, x: colDrift, filter: "blur(8px)" });
      });

      // Batch animation = smooth & performance-friendly
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        onEnter: (batch) => {
          gsap.to(batch, {
            y: 0,
            x: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
            overwrite: true,
          });
        },
        onLeaveBack: (batch) => {
          // When scrolling back up, gently reset (not too jumpy)
          gsap.to(batch, {
            y: 18,
            opacity: 0,
            filter: "blur(8px)",
            duration: 0.35,
            ease: "power2.out",
            overwrite: true,
          });
        },
      });

      // (Optional) refresh in case fonts/images shift layout
      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <>

      <div ref={wrapRef} className="min-h-screen px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h1 className="projects-title text-4xl lg:text-6xl font-bold text-white text-center mb-5">
            Projects
          </h1>

          <p className="text-center text-white/60 max-w-2xl mx-auto mb-12">
            A few builds that focus on clean UI, smooth motion, and real-world value.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProjectCard title={"A Demo Gym site"} subtitle={"Gym Website"} desc={"A responsive gym website built with React and Tailwind CSS."} tech={["React", "Tailwind CSS", "Lenis","GSAP"]} live={"https://ironhell.vercel.app/"} github={"https://github.com/webshooterwork/ironhell"} />
            <ProjectCard title={"A restourant site"} subtitle={"Restaurant Website"} desc={"A responsive restaurant website built with React and Tailwind CSS."} tech={["React", "Tailwind CSS", "Lenis","GSAP"]} live={"https://demo-restauran.vercel.app/"} github={"https://github.com/webshooterwork/Demo-Restaurant"} />
          </div>
        </div>
      </div>
    </>
  );
}
