import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const homeentry = useRef(null);
  const nameentry = useRef(null);
  const paraentry = useRef(null);

  const skillsWrapRef = useRef(null);

  // ---------- LENIS ----------
  useEffect(() => {
    const lenis = new Lenis({ smooth: true, lerp: 0.08 });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // ✅ Lenis + ScrollTrigger sync (important)
    lenis.on("scroll", ScrollTrigger.update);
    ScrollTrigger.refresh();

    return () => lenis.destroy();
  }, []);

  // ---------- ENTRY ----------
  useEffect(() => {
    const tl = gsap.timeline();
    tl.from(homeentry.current, {
      y: 100,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    })
      .from(
        nameentry.current,
        { y: 50, opacity: 0, duration: 0.6, ease: "power3.out" },
        "-=0.4"
      )
      .from(
        paraentry.current,
        { y: 30, opacity: 0, duration: 0.6, ease: "power3.out" },
        "-=0.3"
      );
  }, []);

  // ---------- SCROLLTRIGGER: Skills reveal ----------
  useEffect(() => {
    const wrap = skillsWrapRef.current;
    if (!wrap) return;

    const title = wrap.querySelector(".skills-title");
    const cards = wrap.querySelectorAll(".skill-card");

    gsap.set([title, cards], { opacity: 0, y: 30 });

    const ctx = gsap.context(() => {
      gsap.to(title, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: wrap,
          start: "top 80%",
        },
      });

      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: wrap,
          start: "top 70%",
          once: "false", // Set to false for repeated animations on scroll
        },
      });
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen px-6">
      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center">
        {/* Profile Image */}
        <div
          ref={homeentry}
          className="rounded-full h-40 w-40 lg:h-56 lg:w-56 
          border border-white/10 shadow-2xl shadow-red-500/40 
          overflow-hidden mb-6"
        >
          <img
            src="/Navjeet Singh.webp"
            alt="Navjeet Singh"
            className="object-cover h-full w-full"
          />
        </div>

        {/* Name */}
        <h1
          ref={nameentry}
          className="text-3xl lg:text-5xl font-bold 
          font-['Dancing_Script'] tracking-wide text-white"
        >
          Navjeet Singh
        </h1>

        {/* Paragraph */}
        <p
          ref={paraentry}
          className="max-w-2xl text-white/80 mt-6 
          leading-relaxed text-sm lg:text-base font-mono"
        >
          Navjeet Singh is a passionate teenage web developer and emerging entrepreneur
          who believes in building, learning, and growing every single day. At a young age,
          he stepped into the world of technology with a clear vision — not just to code websites,
          but to create digital experiences that look premium, feel smooth, and deliver real value.
        </p>
      </section>

      {/* SKILLS */}
      <section ref={skillsWrapRef} className="min-h-screen flex items-center justify-center">
        <div className="w-full max-w-5xl">
          <h2 className="skills-title text-4xl font-bold text-white text-center mb-10">
            Skills
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* MERN */}
            <div className="skill-card rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl p-6 hover:scale-110 ">
              <div className="flex items-center gap-3">
                <img
                  src="/mern.png"
                  alt="MERN"
                  className="h-10 w-10 object-contain"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
                <div>
                  <p className="text-white font-semibold text-lg">MERN</p>
                  <p className="text-white/60 text-sm">Full-Stack</p>
                </div>
              </div>
              <p className="mt-4 text-white/70 text-sm leading-relaxed">
                MongoDB, Express, React, Node — modern full-stack apps with clean UI and performance.
              </p>
            </div>

            {/* React */}
            <div className="skill-card rounded-2xl border border-blue-400 bg-black/30 backdrop-blur-xl p-6 shadow-2xl shadow-blue-900 ">
              <div className="flex items-center gap-3">
                <img
                  src="/react-js-icon.png"
                  alt="React"
                  className="h-10 w-10 object-contain"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
                <div>
                  <p className="text-white font-semibold text-lg">React</p>
                  <p className="text-white/60 text-sm">Frontend</p>
                </div>
              </div>
              <p className="mt-4 text-white/70 text-sm leading-relaxed">
                Component-based UI, routing, state, and responsive layouts with Tailwind.
              </p>
            </div>

            {/* GSAP */}
            <div className="skill-card rounded-2xl border border-green-400 bg-black/30 backdrop-blur-xl p-6 shadow-2xl shadow-green-900">
              <div className="flex items-center gap-3">
                <img
                  src="/GSAP.png"
                  alt="GSAP"
                  className="h-10 w-10 object-contain"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
                <div>
                  <p className="text-white font-semibold text-lg">GSAP</p>
                  <p className="text-white/60 text-sm">Animation</p>
                </div>
              </div>
              <p className="mt-4 text-white/70 text-sm leading-relaxed">
                Smooth page transitions, scroll animations, and micro-interactions.
              </p>
            </div>

            {/* Fullstack */}
            <div className="skill-card rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl p-6">
              <div className="flex items-center gap-3">
                <img
                  src="/code.png"
                  alt="Fullstack"
                  className="h-10 w-10 object-contain"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
                <div>
                  <p className="text-white font-semibold text-lg">Full-Stack</p>
                  <p className="text-white/60 text-sm">Build & Deploy</p>
                </div>
              </div>
              <p className="mt-4 text-white/70 text-sm leading-relaxed">
                APIs, auth, databases, hosting — complete delivery from idea to launch.
              </p>
            </div>
          </div>

          <p className="text-center text-white/40 text-xs mt-8">
          </p>
        </div>
      </section>
    </div>
  );
}
