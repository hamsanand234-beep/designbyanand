import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { use3DTilt } from "@/hooks/use-3d-tilt";

const services = [
  {
    title: "Graphic Design",
    description: "Visually compelling designs that capture attention and communicate your brand message effectively.",
    icon: "✦",
    color: "from-blue-500/20 to-blue-600/5",
    border: "border-blue-500/20",
    glow: "#3b82f6",
  },
  {
    title: "Video & Motion",
    description: "Raw footage transformed into professional content that captivates audiences and drives engagement.",
    icon: "▶",
    color: "from-violet-500/20 to-violet-600/5",
    border: "border-violet-500/20",
    glow: "#8b5cf6",
  },
  {
    title: "Social Media Marketing",
    description: "Strategic content and performance-driven marketing that grows your online presence.",
    icon: "◈",
    color: "from-pink-500/20 to-pink-600/5",
    border: "border-pink-500/20",
    glow: "#ec4899",
  },
  {
    title: "UI/UX Design",
    description: "Intuitive, modern digital experiences focused on usability, aesthetics, and conversions.",
    icon: "⬡",
    color: "from-cyan-500/20 to-cyan-600/5",
    border: "border-cyan-500/20",
    glow: "#06b6d4",
    imageSrc: null,
  },
  {
    title: "Print Media",
    description: "High-quality print materials that leave a lasting impression on your audience.",
    icon: "▣",
    color: "from-emerald-500/20 to-emerald-600/5",
    border: "border-emerald-500/20",
    glow: "#10b981",
    imageSrc: "/figmaAssets/captive-portal.png",
  },
  {
    title: "FM Advertising",
    description: "Impactful FM advertising campaigns that connect brands with local audiences.",
    icon: "◉",
    color: "from-orange-500/20 to-orange-600/5",
    border: "border-orange-500/20",
    glow: "#f97316",
    imageSrc: "/figmaAssets/fm-1.png",
  },
];

function ServiceCard({ service, index, inView }: { service: typeof services[0]; index: number; inView: boolean }) {
  const { ref, rotateX, rotateY, onMouseMove, onMouseLeave } = use3DTilt(7);

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 60, scale: 0.93 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: 0.1 + index * 0.09, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col rounded-2xl border bg-gradient-to-br ${service.color} ${service.border} p-8 backdrop-blur-md transition-shadow duration-500 hover:shadow-[0_20px_60px_-10px] cursor-default will-change-transform`}
    >
      {/* Top glow on hover */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px rounded-t-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${service.glow}, transparent)` }}
      />

      {/* Icon */}
      <div
        className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-2xl"
        style={{ color: service.glow, transform: "translateZ(20px)" }}
      >
        {service.imageSrc
          ? <img src={service.imageSrc} className="h-7 w-7 object-contain" alt={service.title} />
          : service.icon
        }
      </div>

      {/* Title */}
      <h3
        className="font-['Lexend',Helvetica] text-[20px] font-medium leading-snug text-white mb-4"
        style={{ transform: "translateZ(12px)" }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p className="font-['Lexend',Helvetica] text-[14px] leading-[1.85] text-white/50 flex-1">
        {service.description}
      </p>

      {/* CTA */}
      <div className="mt-8 flex items-center gap-2 text-white/30 transition-all duration-300 group-hover:text-white/80"
        style={{ transform: "translateZ(8px)" }}
      >
        <span className="font-['Lexend',Helvetica] text-[13px] font-medium">Learn More</span>
        <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>

      {/* Corner accent */}
      <div
        className="pointer-events-none absolute right-6 top-6 h-1.5 w-1.5 rounded-full opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: service.glow }}
      />
    </motion.div>
  );
}

export const ServiceOfferingsSection = (): JSX.Element => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="services" ref={ref} className="relative w-full px-6 py-20 sm:px-10 lg:px-16 xl:px-[85px]">
      {/* Background mesh */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full bg-violet-600/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-[#00b2ff]/60" />
          <span className="font-['Lexend',Helvetica] text-[11px] font-semibold tracking-[6px] text-[#00b2ff]/80 uppercase">Services</span>
        </motion.div>

        {/* Heading */}
        <div className="mb-16 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="font-['Lexend',Helvetica] text-[clamp(40px,5.5vw,90px)] font-normal leading-[1.05] text-white"
          >
            SERVICES FORGED<br />
            <span className="bg-gradient-to-r from-white to-white/40 bg-clip-text text-transparent">IN FOCUS</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="max-w-[300px] font-['Lexend',Helvetica] text-[14px] leading-[1.85] text-white/40 lg:text-right"
          >
            Every service crafted with intention, delivered with precision.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3" style={{ perspective: "1200px" }}>
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};
