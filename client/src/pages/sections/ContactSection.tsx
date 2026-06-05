import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MagneticButton } from "@/components/MagneticButton";
import { use3DTilt } from "@/hooks/use-3d-tilt";

const PHONE = "+91 8489921810";
const PHONE_RAW = "918489921810";

const contactItems = [
  {
    emoji: "📞",
    label: "Call Us",
    value: PHONE,
    href: `tel:+${PHONE_RAW}`,
    color: "#00b2ff",
    gradient: "from-[#00b2ff]/15 to-[#0066ff]/5",
    border: "border-[#00b2ff]/25",
  },
  {
    emoji: "💬",
    label: "WhatsApp",
    value: PHONE,
    href: `https://wa.me/${PHONE_RAW}`,
    color: "#25d366",
    gradient: "from-[#25d366]/15 to-[#128c7e]/5",
    border: "border-[#25d366]/25",
  },
];

function ContactCard({ item, delay, inView }: { item: typeof contactItems[0]; delay: number; inView: boolean }) {
  const { ref, rotateX, rotateY, onMouseMove, onMouseLeave } = use3DTilt(5);
  return (
    <motion.a
      ref={ref}
      href={item.href}
      target={item.label === "WhatsApp" ? "_blank" : undefined}
      rel={item.label === "WhatsApp" ? "noopener noreferrer" : undefined}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={`group flex items-center gap-5 rounded-2xl border bg-gradient-to-br ${item.gradient} ${item.border} px-7 py-6 backdrop-blur-md cursor-pointer will-change-transform relative overflow-hidden`}
    >
      {/* Top glow */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-px opacity-0 transition-opacity duration-400 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }}
      />
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl border border-white/10 bg-white/8 transition-all duration-300 group-hover:scale-110"
        style={{ transform: "translateZ(12px)", boxShadow: `0 0 20px ${item.color}30` }}
      >
        {item.emoji}
      </div>
      <div style={{ transform: "translateZ(8px)" }}>
        <p className="font-['Lexend',Helvetica] text-[11px] font-semibold tracking-[4px] uppercase mb-1"
          style={{ color: item.color }}>
          {item.label}
        </p>
        <p className="font-['Lexend',Helvetica] text-[20px] font-medium text-white">{item.value}</p>
      </div>
      <svg
        className="ml-auto h-5 w-5 text-white/20 transition-all duration-300 group-hover:text-white/70 group-hover:translate-x-1"
        fill="none" viewBox="0 0 24 24" stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </motion.a>
  );
}

const wordVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const ContactSection = (): JSX.Element => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden bg-[#050505] px-6 py-28 sm:px-10 lg:px-16 xl:px-[85px]">
      {/* Ambient background */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[5%] top-[10%] h-[500px] w-[500px] rounded-full bg-[#00b2ff]/12 blur-[180px]"
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="pointer-events-none absolute right-[5%] bottom-[10%] h-[420px] w-[420px] rounded-full bg-violet-700/12 blur-[160px]"
      />

      {/* Noise grain */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1000px] text-center">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-3"
        >
          <span className="h-px w-10 bg-[#00b2ff]/60" />
          <span className="font-['Lexend',Helvetica] text-[11px] font-semibold tracking-[6px] text-[#00b2ff]/80 uppercase">Get In Touch</span>
          <span className="h-px w-10 bg-[#00b2ff]/60" />
        </motion.div>

        {/* Headline */}
        <div className="mb-6 overflow-hidden" style={{ perspective: "800px" }}>
          {["LET'S BUILD", "SOMETHING BOLD."].map((line, li) => (
            <div key={li} className="overflow-hidden">
              <motion.div
                custom={li}
                variants={wordVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
              >
                <span className={`font-['Lexend',Helvetica] text-[clamp(44px,6.5vw,100px)] font-normal leading-[1.05] ${li === 1 ? "bg-gradient-to-r from-white via-white/80 to-white/30 bg-clip-text text-transparent" : "text-white"}`}>
                  {line}
                </span>
              </motion.div>
            </div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mx-auto mb-14 max-w-[500px] font-['Lexend',Helvetica] text-[16px] leading-[1.9] text-white/40"
        >
          Ready to turn your vision into a brand that cannot be ignored? Reach out and let's create together.
        </motion.p>

        {/* Contact cards */}
        <div className="mx-auto mb-12 grid max-w-[680px] grid-cols-1 gap-4 sm:grid-cols-2" style={{ perspective: "1000px" }}>
          {contactItems.map((item, i) => (
            <ContactCard key={item.label} item={item} delay={0.3 + i * 0.15} inView={inView} />
          ))}
        </div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.65, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <MagneticButton
            as="a"
            href={`tel:+${PHONE_RAW}`}
            className="inline-flex items-center gap-3 rounded-full bg-[#00b2ff] px-10 py-5 font-['Lexend',Helvetica] text-[16px] font-medium text-white shadow-[0_0_50px_rgba(0,178,255,0.4)] transition-all duration-300 hover:bg-[#009acc] hover:shadow-[0_0_70px_rgba(0,178,255,0.6)]"
          >
            <span>📞</span>
            <span>Call Now: {PHONE}</span>
          </MagneticButton>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={inView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ delay: 0.9, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "center" }}
          className="mx-auto mt-20 mb-8 h-px w-full max-w-[500px] bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
        <motion.p
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.1 }}
          className="font-['Lexend',Helvetica] text-[13px] text-white/25"
        >
          © 2025 Design By Anand. All rights reserved.
        </motion.p>
      </div>
    </section>
  );
};
