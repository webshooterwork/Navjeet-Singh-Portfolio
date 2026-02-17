import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../Components/Navbar";
import { Phone, Mail, MapPin, Linkedin, Github } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const title = root.querySelector(".contact-title");
      const cards = gsap.utils.toArray(".contact-card");

      gsap.fromTo(
        title,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: title, start: "top 85%" },
        }
      );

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
        },
      });

      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <>


      <div ref={wrapRef} className="min-h-screen px-6 py-24">
        <div className="max-w-5xl mx-auto text-center">

          {/* Heading */}
          <h1 className="contact-title text-4xl lg:text-6xl font-bold text-white mb-6">
            Contact Me
          </h1>

          <p className="text-white/60 max-w-2xl mx-auto mb-14">
            If you have a project idea, business requirement, or collaboration in mind,
            feel free to reach out. Let’s build something meaningful.
          </p>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            {/* Phone */}
            <div className="contact-card rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl p-6">
              <Phone className="mx-auto mb-4 text-white/80" size={28} />
              <h3 className="text-white font-semibold text-lg mb-2">Call Me</h3>
              <a
                href="tel:9041707473"
                className="text-white/70 hover:text-white transition"
              >
                9041707473
              </a>
            </div>

            {/* Email */}
            <div className="contact-card rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl p-6">
              <Mail className="mx-auto mb-4 text-white/80" size={28} />
              <h3 className="text-white font-semibold text-lg mb-2">Email</h3>
              <a
                href="mailto:webshooterwork@gmail.com"
                className="text-white/70 hover:text-white transition"
              >
                webshooterwork@gmail.com
              </a>
            </div>

            {/* Location */}
            <div className="contact-card rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl p-6">
              <MapPin className="mx-auto mb-4 text-white/80" size={28} />
              <h3 className="text-white font-semibold text-lg mb-2">Location</h3>
              <p className="text-white/70">India</p>
            </div>

            {/* Social Links */}
            <div className="contact-card rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl p-6">
              <h3 className="text-white font-semibold text-lg mb-4">Social</h3>
              <div className="flex justify-center gap-6">
                <a
                  href="#"
                  className="text-white/70 hover:text-white transition"
                >
                  <Linkedin size={22} />
                </a>
                <a
                  href="#"
                  className="text-white/70 hover:text-white transition"
                >
                  <Github size={22} />
                </a>
              </div>
            </div>

          </div>

          {/* Footer Note */}
          <p className="text-white/40 text-sm mt-16">
            Available for freelance projects, startup collaborations, and custom web solutions.
          </p>

        </div>
      </div>
    </>
  );
}
