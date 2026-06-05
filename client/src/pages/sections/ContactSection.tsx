import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const PHONE = "+91 8489921810";
const PHONE_RAW = "+918489921810";

const contactDetails = [
  {
    icon: "📞",
    label: "Call Us",
    value: PHONE,
    href: `tel:${PHONE_RAW}`,
  },
  {
    icon: "💬",
    label: "WhatsApp",
    value: PHONE,
    href: `https://wa.me/${PHONE_RAW.replace("+", "")}`,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" },
  }),
};

export const ContactSection = (): JSX.Element => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="relative w-full overflow-hidden bg-[#0a0a0a] px-5 py-20 sm:px-8 lg:px-[85px] lg:py-28"
    >
      {/* Background animated gradient blobs */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0], opacity: [0.12, 0.25, 0.12] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[5%] top-[10%] h-[400px] w-[400px] rounded-full bg-blue-700 blur-[160px]"
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 35, 0], opacity: [0.08, 0.18, 0.08] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="pointer-events-none absolute right-[5%] bottom-[10%] h-[350px] w-[350px] rounded-full bg-purple-700 blur-[140px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center">
        {/* Heading */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center"
        >
          <p className="[font-family:'Lexend',Helvetica] text-sm font-bold tracking-[8px] text-[#00b2ff] sm:text-base">
            GET IN TOUCH
          </p>
          <h2 className="mt-4 [font-family:'Lexend',Helvetica] text-[38px] font-normal leading-[1.1] text-white sm:text-[56px] lg:text-[80px] lg:leading-[1.15]">
            LET&apos;S BUILD
            <br />
            SOMETHING BOLD.
          </h2>
          <p className="mt-6 max-w-[560px] mx-auto [font-family:'Lexend',Helvetica] text-base font-normal leading-[1.8] text-[#ffffffa1]">
            Ready to turn your vision into a brand that cannot be ignored? Reach
            out and let's start creating together.
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="mt-14 flex w-full flex-col items-center gap-6 sm:flex-row sm:justify-center lg:mt-20 lg:gap-10">
          {contactDetails.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.label === "WhatsApp" ? "_blank" : undefined}
              rel={item.label === "WhatsApp" ? "noopener noreferrer" : undefined}
              custom={i + 1}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              whileHover={{ y: -8, scale: 1.03, transition: { duration: 0.25 } }}
              className="group flex w-full max-w-[360px] items-center gap-6 rounded-[24px] border border-[#ffffff18] bg-[#ffffff08] px-8 py-7 backdrop-blur-[20px] transition-all duration-300 hover:border-[#00b2ff55] hover:bg-[#ffffff12] hover:shadow-[0_0_40px_rgba(0,178,255,0.12)]"
            >
              <div className="flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-[16px] bg-[#ffffff15] text-[28px] transition-all duration-300 group-hover:bg-[#00b2ff22]">
                {item.icon}
              </div>
              <div className="flex flex-col gap-1">
                <p className="[font-family:'Lexend',Helvetica] text-sm font-medium tracking-[2px] text-[#ffffffa1] uppercase">
                  {item.label}
                </p>
                <p className="[font-family:'Lexend',Helvetica] text-xl font-medium text-white sm:text-2xl">
                  {item.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA button */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-12 lg:mt-16"
        >
          <motion.a
            href={`tel:${PHONE_RAW}`}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 rounded-[14px] bg-[#00b2ff] px-10 py-5 [font-family:'Lexend',Helvetica] text-base font-medium text-white shadow-[0_0_40px_rgba(0,178,255,0.4)] transition-all duration-300 hover:bg-[#0099dd] hover:shadow-[0_0_60px_rgba(0,178,255,0.6)]"
          >
            <span>📞</span>
            <span>Call Now: {PHONE}</span>
          </motion.a>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ delay: 0.8, duration: 1.0 }}
          style={{ transformOrigin: "center" }}
          className="mt-20 h-px w-full max-w-[600px] bg-gradient-to-r from-transparent via-[#ffffff30] to-transparent"
        />

        {/* Footer tag */}
        <motion.p
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-8 [font-family:'Lexend',Helvetica] text-sm text-[#ffffff50]"
        >
          © 2025 Design By Anand. All rights reserved.
        </motion.p>
      </div>
    </section>
  );
};
