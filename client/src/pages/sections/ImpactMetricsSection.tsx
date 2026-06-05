import { motion, useInView, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { use3DTilt } from "@/hooks/use-3d-tilt";

function AnimatedNumber({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(0, to, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: v => setVal(Math.round(v * Math.pow(10, decimals)) / Math.pow(10, decimals)),
    });
    return ctrl.stop;
  }, [inView, to, decimals]);
  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>;
}

function GlassCard3D({
  children,
  className = "",
  glowColor = "#00b2ff",
  delay = 0,
  inView,
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  delay?: number;
  inView: boolean;
}) {
  const { ref, rotateX, rotateY, onMouseMove, onMouseLeave } = use3DTilt(6);
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`relative cursor-default overflow-hidden rounded-[28px] backdrop-blur-xl will-change-transform ${className}`}
    >
      {/* Shine sweep */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 hover:opacity-100"
        style={{ background: `radial-gradient(400px circle at 50% 0%, ${glowColor}12 0%, transparent 70%)` }}
      />
      {children}
    </motion.div>
  );
}

const metricCards = [
  {
    title: "Identity & Style Guides",
    desc: "Branding for creators",
    icon: "/figmaAssets/format-overline.png",
    glow: "#00b2ff",
    border: "border-white/10 bg-white/5",
  },
  {
    title: "Ongoing Design Partnership",
    desc: "Collaboration for product",
    icon: "/figmaAssets/join-right.png",
    glow: "#00b2ff",
    border: "border-[#00b2ff]/30 bg-[#00b2ff]/5",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.14, duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const ImpactMetricsSection = (): JSX.Element => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative w-full px-6 py-20 sm:px-10 lg:px-16 xl:px-[85px]">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#00b2ff]/8 blur-[160px]" />

      <div className="mx-auto max-w-[1400px]">
        {/* Label */}
        <motion.div
          variants={fadeUp} custom={0}
          initial="hidden" animate={inView ? "visible" : "hidden"}
          className="mb-12 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-[#00b2ff]/60" />
          <span className="font-['Lexend',Helvetica] text-[11px] font-semibold tracking-[6px] text-[#00b2ff]/80 uppercase">Impact</span>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Heading side */}
          <div className="flex flex-col justify-between gap-12">
            <motion.h2
              variants={fadeUp} custom={1}
              initial="hidden" animate={inView ? "visible" : "hidden"}
              className="font-['Lexend',Helvetica] text-[clamp(36px,4.5vw,76px)] font-normal leading-[1.08] text-white"
            >
              DESIGN THAT<br />
              <span className="bg-gradient-to-r from-white via-white/80 to-white/30 bg-clip-text text-transparent">
                THINKS BEFORE<br />IT SPEAKS.
              </span>
            </motion.h2>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { to: 420, suffix: "+", label: "From mockups to motion files", decimals: 0 },
                { to: 99.9, suffix: "%", label: "Projects reach final approval", decimals: 1 },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  variants={fadeUp} custom={2 + i}
                  initial="hidden" animate={inView ? "visible" : "hidden"}
                  className="rounded-2xl border border-white/8 bg-white/[0.04] p-6 backdrop-blur-sm"
                >
                  <p className="font-['Lexend',Helvetica] text-[clamp(32px,3.5vw,52px)] font-normal leading-none text-white">
                    <AnimatedNumber to={s.to} suffix={s.suffix} decimals={s.decimals} />
                  </p>
                  <p className="mt-3 font-['Lexend',Helvetica] text-[13px] leading-[1.7] text-white/45">{s.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Animated progress bars */}
            <div className="flex flex-col gap-4">
              {[
                { label: "Client Satisfaction", pct: 99 },
                { label: "On-time Delivery", pct: 94 },
              ].map((bar, i) => (
                <div key={bar.label} className="flex flex-col gap-2">
                  <div className="flex justify-between">
                    <span className="font-['Lexend',Helvetica] text-[13px] text-white/50">{bar.label}</span>
                    <span className="font-['Lexend',Helvetica] text-[13px] text-white/50">{bar.pct}%</span>
                  </div>
                  <div className="h-[6px] w-full rounded-full bg-white/8 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${bar.pct}%` } : {}}
                      transition={{ delay: 0.6 + i * 0.2, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-[#00b2ff] to-violet-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Cards side */}
          <div className="flex flex-col gap-6">
            {metricCards.map((card, i) => (
              <GlassCard3D
                key={card.title}
                className={`border ${card.border}`}
                glowColor={card.glow}
                delay={0.3 + i * 0.18}
                inView={inView}
              >
                <div className="p-8">
                  <h3 className="font-['Lexend',Helvetica] text-[20px] font-normal text-white leading-snug max-w-[220px]">
                    {card.title}
                  </h3>
                  <div className="mt-10 flex items-center gap-6">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/8">
                      <img className="h-8 w-8 object-contain" src={card.icon} alt="" />
                    </div>
                    <div>
                      <p className="font-['Lexend',Helvetica] text-[14px] text-white/50">{card.desc}</p>
                      <button className="mt-2 font-['Lexend',Helvetica] text-[14px] text-[#00b2ff] transition-all hover:gap-2 flex items-center gap-1 group">
                        Learn More
                        <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </GlassCard3D>
            ))}

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-[#00b2ff]/20 bg-gradient-to-br from-[#00b2ff]/10 to-violet-500/5 p-6 backdrop-blur-sm"
            >
              <p className="font-['Lexend',Helvetica] text-[13px] font-semibold tracking-[4px] text-[#00b2ff]/70 uppercase mb-2">Signature Process</p>
              <p className="font-['Lexend',Helvetica] text-[18px] font-medium text-white leading-snug">
                Strategy → Design → Deliver → Wow
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
