import gsap from "gsap";
import { useEffect, useRef } from "react";
import Navbar from "../Components/Navbar";

export default function About() {
  const headingRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.from(headingRef.current, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    }).from(
      contentRef.current,
      {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.4"
    );
  }, []);

  return (
    <>

      <div className="min-h-screen px-6 py-20 flex items-center justify-center">
        <div className="max-w-4xl text-center">

          {/* Heading */}
          <h1
            ref={headingRef}
            className="text-4xl lg:text-6xl font-bold text-white mb-10"
          >
            About Me
          </h1>

          {/* Content */}
          <div
            ref={contentRef}
            className="text-white/80 leading-relaxed text-base lg:text-lg space-y-6"
          >
            <code>
              I am <span className="text-white font-semibold">Navjeet Singh</span>, 
              a passionate teenage web developer and aspiring entrepreneur who believes 
              in building things that actually matter. My journey into technology 
              started with curiosity — but quickly turned into a mission.
            </code>

            <code>
              I don’t just build websites. I build digital experiences that are 
              clean, modern, and performance-focused. From responsive UI designs 
              to full-stack applications using the MERN stack, I focus on creating 
              products that look premium and work smoothly.
            </code>

            <code>
              Beyond coding, I think like a founder. I constantly explore business ideas, 
              analyze how products grow, and understand what makes startups succeed. 
              For me, development is not just about writing code — it’s about solving 
              real problems and building scalable solutions.
            </code>

            <code>
              My goal is clear: to grow as a creator, developer, and entrepreneur. 
              I believe age is just a number — vision, consistency, and execution 
              are what truly matter.
            </code>

            <code className="text-white font-semibold">
              Build. Learn. Improve. Repeat.
            </code>
          </div>

        </div>
      </div>
    </>
  );
}
