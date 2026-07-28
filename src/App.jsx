import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { hero, about, achievements, team, socials } from "./data/content";
import Lottie from "lottie-react";
import brain from "./assets/brain.json";

function Card({ title, subtitle, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      className="bg-[#0a0a0a] rounded-none p-8 border border-white/10 hover:border-white/40 transition-colors drag-zone cursor-none relative overflow-hidden group h-full"
    >
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-2 h-2 bg-[#39FF14]" />
      </div>
      <h3 className="font-bold text-xl tracking-tight uppercase mb-4">{title}</h3>
      {subtitle && <p className="text-neutral-400 text-sm leading-relaxed font-mono">{subtitle}</p>}
    </motion.div>
  );
}

function Section({ title, children, id }) {
  return (
    <motion.section
      id={id}
      className="py-32 border-t border-white/10 relative"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.7 }}
    >
      <div className="flex flex-col md:flex-row md:items-start justify-between mb-16 gap-6">
        <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tighter">{title}</h2>
        <span className="px-3 py-1 bg-white text-black text-[10px] font-bold uppercase tracking-widest">
          Section // {id}
        </span>
      </div>
      {children}
    </motion.section>
  );
}

function CustomCursor() {
  const cursorRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    // Center the cursor exactly on the mouse coordinates
    gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(cursorRef.current, "x", { duration: 0.1, ease: "power3" });
    const yTo = gsap.quickTo(cursorRef.current, "y", { duration: 0.1, ease: "power3" });

    const handleMouseMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handleMouseOver = (e) => {
      if (e.target.closest(".drag-zone")) {
        // Codapress Hover State: Green Rectangle
        gsap.to(cursorRef.current, {
          width: 80, height: 40,
          backgroundColor: "#39FF14",
          duration: 0.3, ease: "expo.out"
        });
        gsap.to(textRef.current, { opacity: 1, scale: 1, duration: 0.2, delay: 0.05 });
      } else {
        // Codapress Default State: Small White Square
        gsap.to(cursorRef.current, {
          width: 25, height: 25,
          backgroundColor: "white",
          duration: 0.3, ease: "expo.out"
        });
        gsap.to(textRef.current, { opacity: 0, scale: 0.5, duration: 0.1 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed top-0 left-0 z-100 flex items-center justify-center mix-blend-difference"
      style={{ width: 25, height: 25, backgroundColor: "white" }}
    >
      <span ref={textRef} className="text-black font-extrabold text-[10px] uppercase tracking-widest opacity-0 scale-50 whitespace-nowrap">
        &lt; View More &gt;
      </span>
    </div>
  );
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Parallax effect for the hero text
  const yHero = useTransform(scrollY, [0, 500], [0, 150]);
  const opacityHero = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-black text-white min-h-screen relative selection:bg-[#39FF14] selection:text-black font-sans cursor-none">
      <CustomCursor />

      {/* Smooth Animating Pill Navbar */}
      <div className="fixed top-0 left-0 w-full z-50 flex justify-center pointer-events-none pt-4">
        <motion.nav
          initial={false}
          animate={{
            width: scrolled ? "400px" : "100%",
            maxWidth: scrolled ? "400px" : "1152px", // max-w-6xl is 1152px
            borderRadius: scrolled ? "9999px" : "0px",
            backgroundColor: scrolled ? "rgba(20, 20, 20, 0.85)" : "transparent",
            border: scrolled ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid transparent",
            backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
            padding: scrolled ? "0.75rem 2rem" : "1rem 1.5rem",
            y: scrolled ? 10 : 0
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="pointer-events-auto flex items-center justify-between"
        >
          <motion.span
            layout
            className="font-extrabold tracking-widest uppercase text-sm"
          >
            SNTC
          </motion.span>
          <motion.div layout className="flex gap-6 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#achievements" className="hover:text-white transition-colors">History</a>
            <a href="#team" className="hover:text-white transition-colors">Team</a>
          </motion.div>
        </motion.nav>
      </div>

      {/* Hero Background - Simulating the WebGL Smoke + Grid */}
      <div className="fixed inset-0 z-0 bg-[#050505] overflow-hidden">
        {/* Moving smoke blobs */}
        <motion.div
          animate={{
            x: ["-20%", "20%", "-10%", "-20%"],
            y: ["-10%", "10%", "20%", "-10%"],
            scale: [1, 1.2, 0.9, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[20%] w-[60vw] h-[60vh] bg-white/10 rounded-full blur-[120px] mix-blend-screen"
        />
        <motion.div
          animate={{
            x: ["20%", "-20%", "10%", "20%"],
            y: ["20%", "-10%", "-20%", "20%"],
            scale: [0.9, 1.1, 1.3, 0.9]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] right-[20%] w-[50vw] h-[50vh] bg-neutral-400/10 rounded-full blur-[100px] mix-blend-screen"
        />

        {/* Fine Dot Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "6px 6px"
          }}
        />
        {/* Vignette to darken edges */}
        <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,1)] pointer-events-none" />
      </div>

      <main className="max-w-6xl mx-auto px-6 relative z-10 pt-32">
        <motion.section
          style={{ y: yHero, opacity: opacityHero }}
          className="min-h-[80vh] flex flex-col items-center justify-center text-center -mt-16"
        >
          <div className="overflow-hidden mb-6">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="inline-block px-3 py-1 border border-white/20 text-[10px] font-mono tracking-widest text-neutral-400 uppercase bg-black/50 backdrop-blur-sm"
            >
              IIT (BHU) Varanasi
            </motion.span>
          </div>

          <h1 className="text-6xl md:text-[7rem] font-extrabold tracking-tighter leading-[0.85] uppercase mix-blend-difference flex flex-col items-center">
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
                className="block text-white"
              >
                Accelerating
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
                className="block text-transparent stroke-text"
                style={{ WebkitTextStroke: "1px rgba(255,255,255,0.5)" }}
              >
                Technical
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
                className="block text-neutral-400"
              >
                Knowledge
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 text-neutral-400 max-w-xl mx-auto text-sm font-mono leading-relaxed"
          >
            {hero.subtitle || "The official technical body distilling complexity into practical, relevant resources that support real-world progress."}
          </motion.p>
        </motion.section>

        <Section title="About Us" id="about">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* Left Column: Text Content */}
            <div className="flex flex-col gap-6">
              <h3 className="text-2xl font-bold tracking-tight text-white">
                Igniting Innovation at IIT (BHU) Varanasi
              </h3>
              <p className="text-neutral-400 text-lg leading-relaxed">
                The Science and Technology Council, nestled within the prestigious walls of IIT BHU, is a beacon of student initiative and innovation. This organization, driven by the relentless curiosity and passion of its student members, is dedicated to fostering a deep understanding and practical application of science and technology. It serves as a vibrant hub within the IIT BHU community, illuminating the path of scientific discovery and technological advancement.
              </p>
            </div>

            {/* Right Column: Brain SVG */}
            <div className="relative flex justify-center items-center group drag-zone">
              {/* Optional background glow to make the SVG pop */}
              <div className="absolute inset-0 bg-purple-600/10 group-hover:bg-purple-600/20 blur-[80px] rounded-full transition-colors duration-500" />

              <div className="relative z-10 w-full max-w-100 aspect-square">
                <Lottie animationData={brain} loop={true} />
              </div>
            </div>

          </div>
        </Section>

        <Section title="Achievements" id="achievements">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 p-px">
            {achievements?.map((a, i) => <Card key={i} index={i} {...a} />)}
          </div>
        </Section>

        <Section title="Current Helm" id="team">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 p-px">
            {team?.map((t, i) => <Card key={i} index={i} title={t.name} subtitle={t.role} />)}
          </div>
        </Section>
      </main>

      <footer className="border-t border-white/10 py-12 mt-20 relative z-10 bg-black">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-mono text-neutral-500 uppercase tracking-widest">
          <div className="flex items-center gap-4">
            <div className="w-6 h-6 bg-white text-black flex items-center justify-center font-bold text-[10px]">C</div>
            <span>© 2026 SNTC Publishing. All rights reserved.</span>
          </div>
          <div className="flex gap-8">
            <a href={`mailto:${socials?.email}`} className="hover:text-white transition-colors">Email</a>
            <a href={socials?.instagram} className="hover:text-white transition-colors">Instagram</a>
            <a href={socials?.linkedin} className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;