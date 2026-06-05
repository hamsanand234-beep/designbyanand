import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useCallback } from "react";
import { MagneticButton } from "@/components/MagneticButton";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "My Work", href: "#work" },
  { label: "Service", href: "#services" },
];

const headline = ["WE DON'T", "JUST DESIGN", "WE BUILD", "BRANDS."];

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

const charVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { delay: 0.9 + i * 0.045, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const HeroBrandStatementSection = (): JSX.Element => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  // mouse parallax for hero
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    const w = window.innerWidth, h = window.innerHeight;
    mx.set((e.clientX / w - 0.5) * 20);
    my.set((e.clientY / h - 0.5) * 12);
  }, [mx, my]);

  // build char list with line tracking
  let globalIndex = 0;
  const lines = headline.map((line) => {
    const chars = line.split("").map((ch, ci) => ({ ch, idx: globalIndex++ + ci }));
    globalIndex += line.length - 1;
    return chars;
  });
  let gi = 0;
  const linesWithIndex = headline.map((line) =>
    line.split("").map((ch) => ({ ch, idx: gi++ }))
  );

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={onMouseMove}
      className="relative w-full overflow-hidden bg-[#050505]"
      style={{ perspective: "1200px" }}
    >
      {/* Parallax hero image */}
      <div className="relative min-h-[100svh] w-full">
        <motion.div style={{ y: imgY }} className="absolute inset-0 will-change-transform">
          <div className="absolute inset-0 scale-110">
            <img
              className="h-full w-full object-cover object-center"
              alt="Hero"
              src="/figmaAssets/chatgpt-image-jun-2--2026--04-53-40-pm-1.png"
              style={{ filter: "brightness(0.55)" }}
            />
          </div>
        </motion.div>

        {/* Gradient overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/70" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20" />

        {/* Ambient orbs with mouse parallax */}
        <motion.div
          style={{ x: sx, y: sy }}
          className="pointer-events-none absolute left-[8%] top-[18%] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]"
        />
        <motion.div
          style={{ x: useTransform(sx, v => -v * 0.6), y: useTransform(sy, v => -v * 0.6) }}
          className="pointer-events-none absolute right-[5%] bottom-[12%] h-[380px] w-[380px] rounded-full bg-violet-700/15 blur-[120px]"
        />

        {/* Noise grain overlay */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "200px",
          }}
        />

        {/* Content */}
        <motion.div
          style={{ y: textY }}
          className="relative z-10 flex min-h-[100svh] flex-col px-6 pt-8 pb-12 sm:px-10 lg:px-16 xl:px-[105px]"
        >
          {/* Nav */}
          <motion.header
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-between gap-8"
          >
            {/* Logo */}
            <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              src="/figmaAssets/logo-white-1.png"
              alt="Design By Anand"
              className="h-auto w-[130px] shrink-0 sm:w-[155px] lg:w-[176px]"
            />
            <nav className="hidden md:block">
              <ul className="flex items-center gap-10 lg:gap-14">
                {navItems.map((item, i) => (
                  <motion.li key={item.label}
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.07, duration: 0.5 }}
                  >
                    <button
                      onClick={() => scrollTo(item.href)}
                      className="group relative font-['Lexend',Helvetica] text-[15px] font-medium text-white/70 transition-colors hover:text-white"
                    >
                      {item.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#00b2ff] transition-all duration-300 group-hover:w-full" />
                    </button>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="ml-auto flex items-center gap-5">
              <motion.button
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}
                onClick={() => scrollTo("#contact")}
                className="font-['Lexend',Helvetica] text-[15px] font-medium text-white/70 hover:text-white transition-colors"
              >Register</motion.button>
              <MagneticButton
                onClick={() => scrollTo("#contact")}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 font-['Lexend',Helvetica] text-[14px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/20"
              >
                Contact Us
              </MagneticButton>
            </div>
          </motion.header>

          {/* Hero text */}
          <div className="mt-auto flex flex-1 flex-col justify-end pb-16 lg:pb-24">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mb-6 font-['Lexend',Helvetica] text-[11px] font-bold tracking-[10px] text-[#00b2ff] uppercase"
            >
              Creative Freelancer
            </motion.p>

            <div className="mb-10" style={{ perspective: "800px" }}>
              {linesWithIndex.map((chars, li) => (
                <div key={li} className="overflow-hidden leading-none">
                  <div className="flex flex-wrap">
                    {chars.map(({ ch, idx }) => (
                      <motion.span
                        key={idx}
                        custom={idx}
                        variants={charVariants}
                        initial="hidden"
                        animate="visible"
                        className="font-['Lexend',Helvetica] text-[clamp(44px,7.5vw,120px)] font-medium text-white"
                        style={{ display: ch === " " ? "inline" : "inline-block", marginRight: ch === " " ? "0.28em" : "0" }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.7, duration: 0.6 }}
              >
                <MagneticButton
                  onClick={() => scrollTo("#contact")}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#00b2ff] px-8 py-4 font-['Lexend',Helvetica] text-[15px] font-medium text-white shadow-[0_0_40px_rgba(0,178,255,0.35)] transition-all duration-300 hover:bg-[#0099dd] hover:shadow-[0_0_60px_rgba(0,178,255,0.55)]"
                >
                  Get Started
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </MagneticButton>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.85, duration: 0.6 }}
                className="flex gap-10 sm:gap-16"
              >
                {[{ label: "Projects Crafted", value: "30+" }, { label: "Audits Completed", value: "25+" }].map((s, i) => (
                  <div key={s.label} className="flex items-start gap-3">
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 2 + i * 0.15, type: "spring", stiffness: 300 }}
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#00b2ff]"
                    />
                    <div>
                      <p className="font-['Lexend',Helvetica] text-[12px] font-medium text-white/60 uppercase tracking-wider">{s.label}</p>
                      <p className="font-['Lexend',Helvetica] text-[clamp(36px,4vw,64px)] font-medium leading-none text-white">{s.value}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
