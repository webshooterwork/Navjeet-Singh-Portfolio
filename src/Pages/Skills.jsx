import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../Components/Navbar";
import { Code2, Database, Server, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function SkillCard({ Icon, title, level, desc }) {
  return (
    <div className="skill-card rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl p-6">
      
      <div className="flex items-center gap-3 mb-4">
        <div className="rounded-xl bg-white/10 p-3">
          <Icon className="text-white/80" />
        </div>
        <h3 className="text-white font-semibold text-lg">{title}</h3>
      </div>

      <p className="text-white/60 text-sm mb-5">{desc}</p>

      {/* Progress Bar */}
      <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
        <div
          className="progress-bar bg-white h-full rounded-full"
          data-level={level}
          style={{ width: "0%" }}
        ></div>
      </div>

      <p className="text-right text-xs text-white/50 mt-2">{level}%</p>
    </div>
  );
}

export default function Skills() {
  const wrapRef = useRef(null);

  const skills = [
    {
      Icon: Code2,
      title: "Frontend (React + Tailwind)",
      level: 90,
      desc: "Building responsive, clean and modern user interfaces with smooth animations.",
    },
    {
      Icon: Server,
      title: "Backend (Node + Express)",
      level: 80,
      desc: "Creating APIs, authentication systems and scalable server-side logic.",
    },
    {
      Icon: Database,
      title: "Database (MongoDB)",
      level: 75,
      desc: "Designing and managing structured NoSQL databases for real-world apps.",
    },
    {
      Icon: Zap,
      title: "GSAP & Animations",
      level: 85,
      desc: "Crafting smooth, professional scroll animations and transitions.",
    },
  ];

  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const title = root.querySelector(".skills-title");
      const cards = gsap.utils.toArray(".skill-card");

      // Title animation
      gsap.fromTo(
        title,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: title, start: "top 85%" },
        }
      );

      // Cards fade + lift
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power3.out",
              stagger: 0.1,
            }
          );

          // Animate progress bars
          batch.forEach((card) => {
            const bar = card.querySelector(".progress-bar");
            const level = bar.getAttribute("data-level");

            gsap.to(bar, {
              width: level + "%",
              duration: 1.2,
              ease: "power3.out",
            });
          });
        },
      });

      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <>

      <div ref={wrapRef} className="min-h-screen px-6 py-24">
        <div className="max-w-5xl mx-auto">
          
          <h1 className="skills-title text-4xl lg:text-6xl font-bold text-white text-center mb-6">
            Skills
          </h1>

          <p className="text-center text-white/60 max-w-2xl mx-auto mb-12">
            My technical expertise and tools I use to build premium, scalable web experiences.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <SkillCard key={index} {...skill} />
            ))}
          </div>

        </div>
      </div>
    </>
  );
}
