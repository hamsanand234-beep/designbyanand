import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FounderIntroSection } from "./sections/FounderIntroSection";
import { HeroBrandStatementSection } from "./sections/HeroBrandStatementSection";
import { ImpactMetricsSection } from "./sections/ImpactMetricsSection";
import { ServiceOfferingsSection } from "./sections/ServiceOfferingsSection";
import { ContactSection } from "./sections/ContactSection";
import { MarqueeStrip } from "@/components/MarqueeStrip";

/* ─── Work section poster data ─── */
const posterPairs = [
  [
    { src: "/figmaAssets/stall-1-1.png", alt: "Stall 1" },
    { src: "/figmaAssets/dabba-beat-2-1.png", alt: "Dabba Beat" },
  ],
  [
    { src: "/figmaAssets/stall-2-1.png", alt: "Stall 2" },
    { src: "/figmaAssets/10-x-8-1.png", alt: "10x8" },
  ],
];

const singleSections = [
  {
    title: "POWER HOUSE PARTY",
    items: [{ src: "/figmaAssets/power-house-party-2026-final-jpg-1.png", alt: "Power House Party", wide: true }],
  },
  {
    title: "RAJ DURAIS ATHER",
    items: [
      { src: "/figmaAssets/savevid-net-621647905-17995045862904435-5384649739649805361-n-1.png", alt: "Raj Durais" },
      { src: "/figmaAssets/whatsapp-image-2026-06-05-at-10-47-18-am-1.png", alt: "Raj Durais 2" },
    ],
  },
  {
    title: "WALKATHON",
    items: [{ src: "/figmaAssets/savevid-net-580969233-18077149901150015-8627297352102196544-n-1.png", alt: "Walkathon", wide: true }],
  },
];

const serviceIcons = [
  { src: "/figmaAssets/curve-1.png", alt: "Curve", size: "h-[54px] w-[54px]" },
  { src: "/figmaAssets/music-edition-1.png", alt: "Music", size: "h-[46px] w-[46px]" },
  { src: "/figmaAssets/bullhorn-1.png", alt: "Bullhorn", size: "h-[54px] w-[54px]" },
  { src: "/figmaAssets/web-design-1.png", alt: "Web Design", size: "h-[46px] w-[46px]" },
];

/* ─── Poster card with parallax ─── */
function PosterCard({ src, alt, delay, inView }: { src: string; alt: string; delay: number; inView: boolean }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl bg-white/5"
    >
      <motion.img
        style={{ y }}
        src={src}
        alt={alt}
        className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105 will-change-transform"
      />
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-white/25" />
    </motion.div>
  );
}

/* ─── Work section ─── */
function WorkSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="work" ref={ref} className="relative w-full px-6 py-20 sm:px-10 lg:px-16 xl:px-[85px]">
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-6 flex items-center gap-4"
      >
        <span className="h-px w-12 bg-[#00b2ff]/60" />
        <span className="font-['Lexend',Helvetica] text-[11px] font-semibold tracking-[6px] text-[#00b2ff]/80 uppercase">Portfolio</span>
      </motion.div>

      {/* Big heading */}
      <div className="mb-16 overflow-hidden">
        <motion.h2
          initial={{ y: 80, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-['Lexend',Helvetica] text-[clamp(60px,10vw,160px)] font-normal leading-[0.95] text-white"
        >
          MY WORK
        </motion.h2>
      </div>

      {/* POSTERS sub-heading */}
      <div className="mb-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="flex items-baseline gap-6 mb-2"
        >
          <h3 className="font-['Lexend',Helvetica] text-[clamp(28px,4vw,64px)] font-normal text-white">POSTERS</h3>
          <div className="h-px flex-1 bg-white/10 hidden lg:block" />
        </motion.div>
        <motion.h4
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="font-['Lexend',Helvetica] text-[clamp(18px,2.5vw,40px)] font-normal text-white/40"
        >
          ARANGAM ADHIRATTUME
        </motion.h4>
      </div>

      {/* Poster grid pairs */}
      <div className="flex flex-col gap-6 mb-16">
        {posterPairs.map((pair, ri) => (
          <div key={ri} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {pair.map((poster, pi) => (
              <PosterCard key={poster.src} src={poster.src} alt={poster.alt} delay={0.1 + (ri * 2 + pi) * 0.1} inView={inView} />
            ))}
          </div>
        ))}
      </div>

      {/* Single sections */}
      {singleSections.map((section, si) => (
        <motion.div
          key={section.title}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 + si * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <div className="flex items-baseline gap-6 mb-6">
            <h3 className="font-['Lexend',Helvetica] text-[clamp(18px,3vw,56px)] font-normal text-white/80">
              {section.title}
            </h3>
            <div className="h-px flex-1 bg-white/8 hidden lg:block" />
          </div>
          <div className={`grid gap-6 ${section.items.length > 1 ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
            {section.items.map((item) => (
              <div key={item.src} className="group relative overflow-hidden rounded-2xl bg-white/5">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 group-hover:ring-white/20 transition-all" />
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </section>
  );
}

/* ─── Sticky scroll progress bar ─── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-gradient-to-r from-[#00b2ff] via-violet-500 to-[#00b2ff]"
    />
  );
}

/* ─── Main page ─── */
export const Hamsanand = (): JSX.Element => {
  const iconRef = useRef(null);
  const iconInView = useInView(iconRef, { once: true, margin: "-40px" });

  return (
    <main className="w-full bg-[#0a0a0a] text-white">
      {/* Scroll progress indicator */}
      <ScrollProgress />

      {/* Hero — contains nav + logo internally */}
      <HeroBrandStatementSection />

      {/* Marquee divider */}
      <MarqueeStrip />

      {/* About / Founder */}
      <FounderIntroSection />

      {/* Impact metrics */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <ImpactMetricsSection />
      </div>

      {/* Service icons row */}
      <section ref={iconRef} className="w-full px-6 pt-4 pb-2 sm:px-10 lg:px-16 xl:px-[85px]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={iconInView ? { opacity: 1 } : {}}
          className="flex flex-wrap items-center justify-center gap-10 lg:gap-20 mb-0"
        >
          {serviceIcons.map((icon, i) => (
            <motion.img
              key={icon.src}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={iconInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.2, rotate: 8, transition: { duration: 0.3 } }}
              className={`${icon.size} cursor-pointer object-cover drop-shadow-[0_0_12px_rgba(255,255,255,0.2)] transition-all`}
              alt={icon.alt}
              src={icon.src}
            />
          ))}
        </motion.div>
      </section>

      {/* Services */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <ServiceOfferingsSection />
      </div>

      {/* Marquee divider 2 */}
      <MarqueeStrip />

      {/* Work portfolio */}
      <WorkSection />

      {/* Contact */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <ContactSection />
      </div>
    </main>
  );
};
