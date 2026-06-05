import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { use3DTilt } from "@/hooks/use-3d-tilt";

const storyLines = [
  "Design By Anand is more than a creative studio.",
  "It's where ideas become brands, brands become experiences,",
  "and experiences create impact.",
  "Founded by Anand with a vision to help businesses stand out",
  "in a crowded digital world — combining creativity, strategy,",
  "and innovation to deliver results that matter.",
];

const services = ["Design", "Video Production", "Websites", "SEO", "Social Media"];

function TiltImage() {
  const { ref, rotateX, rotateY, onMouseMove, onMouseLeave } = use3DTilt(8);
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      className="relative cursor-pointer overflow-visible rounded-2xl will-change-transform"
    >
      {/* Glow behind */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#00b2ff]/10 via-transparent to-violet-500/10 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="overflow-hidden rounded-2xl">
        <motion.img
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="h-auto w-full object-cover"
          alt="Anand – Founder"
          src="/figmaAssets/mask-group.png"
        />
      </div>
      {/* Logo overlay — floats in 3D */}
      <div
        className="pointer-events-none absolute -bottom-10 left-4 w-[42%] max-w-[340px]"
        style={{ transform: "translateZ(24px)" }}
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-[16px] bg-white/5 backdrop-blur-[20px]" />
          <img className="relative z-10 h-auto w-full" alt="Logo" src="/figmaAssets/logo-white-3.png" />
        </div>
      </div>
    </motion.div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const FounderIntroSection = (): JSX.Element => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="relative w-full px-6 py-20 sm:px-10 lg:px-16 xl:px-[85px] lg:py-28">
      {/* Subtle section label */}
      <motion.div
        variants={fadeUp} custom={0}
        initial="hidden" animate={inView ? "visible" : "hidden"}
        className="mb-14 flex items-center gap-4"
      >
        <span className="h-px w-12 bg-[#00b2ff]/60" />
        <span className="font-['Lexend',Helvetica] text-[11px] font-semibold tracking-[6px] text-[#00b2ff]/80 uppercase">About</span>
      </motion.div>

      {/* Header row */}
      <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
        <motion.h2
          variants={fadeUp} custom={1}
          initial="hidden" animate={inView ? "visible" : "hidden"}
          className="font-['Lexend',Helvetica] text-[clamp(32px,4.5vw,72px)] font-normal leading-[1.1] text-white"
        >
          HI, I&apos;M ANAND,<br />
          THE FOUNDER OF<br />
          <span className="bg-gradient-to-r from-white to-white/50 bg-clip-text text-transparent">DESIGN BY ANAND.</span>
        </motion.h2>

        <motion.div
          variants={fadeUp} custom={2}
          initial="hidden" animate={inView ? "visible" : "hidden"}
          className="flex flex-col justify-center"
        >
          <p className="font-['Lexend',Helvetica] text-[clamp(16px,1.5vw,22px)] font-normal leading-[2] text-white/70">
            Started as a freelancer.
            <br />Now helping businesses grow through
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {services.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.4 }}
                className="rounded-full border border-[#00b2ff]/30 bg-[#00b2ff]/10 px-4 py-1.5 font-['Lexend',Helvetica] text-[13px] font-medium text-[#00b2ff]"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Body grid */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:items-start">
        {/* 3D Tilt Image */}
        <motion.div
          variants={fadeUp} custom={3}
          initial="hidden" animate={inView ? "visible" : "hidden"}
          className="group pb-14"
        >
          <TiltImage />
        </motion.div>

        {/* Text card */}
        <motion.div
          variants={fadeUp} custom={4}
          initial="hidden" animate={inView ? "visible" : "hidden"}
          className="flex flex-col gap-8 rounded-2xl border border-white/8 bg-white/[0.03] p-8 backdrop-blur-sm lg:p-10"
        >
          <div>
            <p className="font-['Lexend',Helvetica] text-[11px] font-semibold tracking-[5px] text-white/40 uppercase mb-3">Philosophy</p>
            <h3 className="font-['Lexend',Helvetica] text-[22px] font-medium leading-snug text-white">
              Solitary Focus.<br />
              <span className="text-white/60">Bold Results.</span>
            </h3>
            <p className="mt-4 font-['Lexend',Helvetica] text-[15px] leading-[1.9] text-white/50">
              In an age of noise and templates, I work in silence to shape bold, functional, and meaningful digital experiences. No agency layers. No rushed compromises.
            </p>
          </div>

          <div className="h-px w-full bg-white/8" />

          <div>
            <h3 className="font-['Lexend',Helvetica] text-[18px] font-medium text-white mb-4">
              WE DON&apos;T FOLLOW TRENDS.<br />
              <span className="bg-gradient-to-r from-[#00b2ff] to-violet-400 bg-clip-text text-transparent">WE CREATE THEM.</span>
            </h3>
            <div className="flex flex-col gap-1">
              {storyLines.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
                  className="font-['Lexend',Helvetica] text-[14px] leading-[1.85] text-white/45"
                >
                  {line}
                </motion.p>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 1.1, duration: 0.5 }}
            className="rounded-xl bg-gradient-to-r from-[#00b2ff]/15 to-violet-500/10 border border-[#00b2ff]/20 px-6 py-4"
          >
            <p className="font-['Lexend',Helvetica] text-[16px] font-semibold text-white">
              Make Your Brand Impossible To Ignore
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
