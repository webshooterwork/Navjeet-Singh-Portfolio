import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import gsap from "gsap";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // set initial hidden state ONCE (important)
  useEffect(() => {
    if (menuRef.current) gsap.set(menuRef.current, { xPercent: -100 });
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const links = gsap.utils.toArray(".nav-link", menu);

    const ctx = gsap.context(() => {
      if (open) {
        gsap.set(links, { y: 24, opacity: 0 });

        const tl = gsap.timeline();
        tl.to(menu, { xPercent: 0, duration: 0.35, ease: "power3.out" })
          .to(
            links,
            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              ease: "power3.out",
              stagger: 0.08,
            },
            "-=0.12"
          );
      } else {
        gsap.to(menu, { xPercent: -100, duration: 0.25, ease: "power2.inOut" });
      }
    }, menu);

    return () => ctx.revert();
  }, [open]);

  const items = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/projects", label: "Projects" },
    { to: "/services", label: "Services" },
    { to: "/skills", label: "Skills" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={`fixed left-6 top-6 lg:scale-110 scale-100 z-60
        transition-all duration-300 ease-in-out
        ${open ? "rotate-180 opacity-100 text-white" : "opacity-70 hover:opacity-100 text-white"}`}
        aria-label={open ? "Close Menu" : "Open Menu"}
        aria-expanded={open}
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300
        ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      {/* Menu */}
      <div
        ref={menuRef}
        className="fixed top-0 left-0 z-50 h-screen w-screen bg-black/90 backdrop-blur-xl
        flex flex-col items-center justify-center gap-8 will-change-transform"
      >
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={() => setOpen(false)}
            className="
              nav-link opacity-0
              relative text-3xl font-bold text-white/90 tracking-wide
              transition-colors duration-200 hover:text-white
              after:content-[''] after:absolute after:left-0 after:-bottom-2 after:h-0.5 after:w-full
              after:origin-left after:scale-x-0 after:bg-white/80 after:transition-transform after:duration-300
              hover:after:scale-x-100
            "
          >
            {item.label}
          </Link>
        ))}
      </div>
    </>
  );
}
