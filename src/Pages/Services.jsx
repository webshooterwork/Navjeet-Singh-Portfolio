import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../Components/Navbar";
import { Briefcase, ShoppingCart, LayoutTemplate, Code2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function ServiceCard({ Icon, title, desc, points = [] }) {
  return (
    <div className="service-card group rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl p-6
    transition-transform duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <Icon className="text-white/80" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-lg">{title}</h3>
            <div className="mt-1 h-0.5 w-0 bg-white/70 transition-all duration-300 group-hover:w-16" />
          </div>
        </div>

        <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/60">
          Service
        </span>
      </div>

      <p className="mt-4 text-white/70 text-sm leading-relaxed">{desc}</p>

      <ul className="mt-5 space-y-2">
        {points.map((p) => (
          <li key={p} className="text-sm text-white/70 flex items-start gap-2">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/60" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Services() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const title = root.querySelector(".services-title");
      const sub = root.querySelector(".services-sub");
      const cards = gsap.utils.toArray(".service-card");

      gsap.set([title, sub], { opacity: 0, y: 16, filter: "blur(6px)" });
      gsap.set(cards, { opacity: 0, y: 18, filter: "blur(8px)" });

      gsap.to([title, sub], {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: title, start: "top 85%" },
      });

      ScrollTrigger.batch(cards, {
        start: "top 88%",
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
            overwrite: true,
          });
        },
        onLeaveBack: (batch) => {
          gsap.to(batch, {
            opacity: 0,
            y: 18,
            filter: "blur(8px)",
            duration: 0.35,
            ease: "power2.out",
            overwrite: true,
          });
        },
      });

      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      Icon: LayoutTemplate,
      title: "Portfolio Websites",
      desc: "Personal portfolio that looks premium, loads fast, and makes clients trust you instantly.",
      points: ["Modern design + animations", "Responsive (mobile-first)", "SEO basics + clean structure"],
    },
    {
      Icon: ShoppingCart,
      title: "E-commerce Sites",
      desc: "Online store setup with product pages, smooth UI, and a structure that can scale.",
      points: ["Product layout + categories", "Cart-ready UI", "Performance focused pages"],
    },
    {
      Icon: Briefcase,
      title: "Business Websites",
      desc: "Professional business website to show services, build trust, and convert visitors into leads.",
      points: ["Service sections + CTA", "Contact forms layout", "Premium branding style"],
    },
    {
      Icon: Code2,
      title: "Custom Web Apps",
      desc: "If you have an idea, I can turn it into a working web app with clean UI and logic.",
      points: ["Custom features & dashboards", "API integration", "Scalable frontend structure"],
    },
  ];

  return (
    <>

      <div ref={wrapRef} className="min-h-screen px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h1 className="services-title text-4xl lg:text-6xl font-bold text-white text-center">
            Services
          </h1>
          <p className="services-sub text-center text-white/60 max-w-2xl mx-auto mt-4">
            I build clean, modern websites and web apps that look premium and work smoothly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 mt-12">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-14 text-center">
            <p className="text-white/60 mb-4">
              Want a website that looks premium and helps you grow?
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black
              transition hover:opacity-90"
            >
              Let’s Work Together
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
