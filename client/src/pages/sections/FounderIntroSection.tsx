import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const introParagraphs = [
  "Started as a freelancer.",
  "Now helping businesses grow through",
  "Design, Video Production, Websites,",
  "SEO and Social Media Marketing",
];

const studioParagraph = [
  "In an age of noise and templates, I work in silence to shape bold, functional, and meaningful digital experiences. No agency layers. No rushed compromises.",
];

const storyLines = [
  "Design By Anand is more than a creative studio.",
  "It's where ideas become brands, brands become experiences, and experiences create impact.",
  "Founded by Anand with a vision to help businesses stand out in a crowded digital world, Design By Anand combines creativity, strategy, and innovation to deliver results that matter.",
  "From stunning visual identities and cinematic video content to high-converting websites and performance-driven marketing campaigns, every project is crafted with one goal:",
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export const FounderIntroSection = (): JSX.Element => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="relative w-full px-5 py-8 md:px-8 md:py-10 lg:px-10 lg:py-12">
      <div className="mx-auto flex w-full max-w-[1831px] flex-col gap-8 lg:gap-10">
        <motion.header
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.85fr)] lg:items-start lg:gap-8"
        >
          <h2 className="[font-family:'Lexend',Helvetica] text-[28px] font-normal leading-[1.15] tracking-[0] text-white sm:text-[40px] md:text-[52px] lg:text-[64px] lg:leading-[1.18]">
            HI, I&apos;M ANAND,
            <br />
            THE FOUNDER OF
            <br />
            DESIGN BY ANAND.
          </h2>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="[font-family:'Lexend',Helvetica] text-base font-normal leading-[1.9] tracking-[0] text-white sm:text-xl md:text-2xl lg:pt-1 lg:text-[32px] lg:leading-[1.95]"
          >
            {introParagraphs.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </motion.div>
        </motion.header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,939px)_minmax(0,594px)] lg:items-start lg:gap-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-none group">
              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.6 }}
                className="h-auto w-full object-cover"
                alt="Founder standing in front of Design By Anand signage"
                src="/figmaAssets/mask-group.png"
              />
            </div>
            <div className="pointer-events-none relative -mt-20 ml-0 w-[180px] max-w-[42%] sm:-mt-24 sm:ml-4 sm:w-[220px] md:-mt-28 md:ml-6 md:w-[280px] lg:-mt-[242px] lg:ml-[17px] lg:w-[433px]">
              <div className="absolute left-1/2 top-1/2 h-[38%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-[20px] bg-[#ffffff0d] backdrop-blur-[25px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(25px)_brightness(100%)]" />
              <img
                className="relative z-10 h-auto w-full object-cover"
                alt="Logo WHITE"
                src="/figmaAssets/logo-white-3.png"
              />
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            <Card className="h-full border-0 bg-transparent shadow-none">
              <CardContent className="flex h-full flex-col p-0">
                <div className="[font-family:'Lexend',Helvetica] text-xl font-medium leading-[1.25] tracking-[0] text-white sm:text-2xl sm:leading-[30px]">
                  Solitary Focus. Bold Results.
                </div>
                <div className="mt-6 [font-family:'Lexend',Helvetica] text-sm font-normal leading-[30px] tracking-[0] text-[#ffffffa1] md:text-base">
                  {studioParagraph.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-8 [font-family:'Lexend',Helvetica] text-xl font-medium leading-[1.25] tracking-[0] text-white sm:text-2xl sm:leading-[30px]">
                  WE DON&apos;T FOLLOW TRENDS.
                  <br />
                  WE CREATE THEM
                </div>
                <div className="mt-10 [font-family:'Lexend',Helvetica] text-sm font-normal leading-[30px] tracking-[0] text-[#ffffffa1] md:text-base">
                  {storyLines.map((line, i) => (
                    <motion.p
                      key={line}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                    >
                      {line}
                    </motion.p>
                  ))}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ delay: 1.1, duration: 0.5 }}
                    className="mt-2 text-xl font-bold leading-[1.35] text-white sm:text-2xl"
                  >
                    Make Your Brand Impossible To Ignore
                  </motion.p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
