import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const metricCards = [
  {
    title: "Identity & Style Guides",
    description: "Branding for creators",
    icon: {
      alt: "Format overline",
      src: "/figmaAssets/format-overline.png",
    },
    variant: "filled" as const,
  },
  {
    title: "Ongoing Design Partnership",
    description: "Collaboration for product",
    icon: {
      alt: "Join right",
      src: "/figmaAssets/join-right.png",
    },
    variant: "outlined" as const,
  },
];

const stats = [
  {
    value: "420+",
    label: "From mockups to motion files",
    numericValue: 420,
  },
  {
    value: "99.9%",
    label: "Projects reach final approval",
    numericValue: 99.9,
  },
];

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v * 10) / 10),
    });
    return controls.stop;
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export const ImpactMetricsSection = (): JSX.Element => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative w-full px-5 py-0 text-white sm:px-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-[1512px] flex-col gap-8 lg:gap-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,752px)_minmax(0,1fr)] lg:items-start lg:gap-[73px]">
          <motion.header
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ duration: 0.7 }}
            className="max-w-[752px]"
          >
            <h2 className="[font-family:'Lexend',Helvetica] text-[38px] font-normal leading-[1.1] tracking-[0] text-white sm:text-[52px] md:text-[64px] lg:text-[80px] lg:leading-[124px]">
              DESIGN THAT THINKS BEFORE IT SPEAKS.
            </h2>
          </motion.header>

          <div className="grid grid-cols-1 gap-6 pt-1 md:grid-cols-2 lg:grid-cols-[319px_319px] lg:justify-end lg:gap-[53px]">
            <div className="flex flex-col gap-10 lg:pt-[189px]">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="flex items-start gap-[27px]"
              >
                <p className="mt-1.5 min-w-[94px] [font-family:'Lexend',Helvetica] text-[40px] font-normal leading-[37px] tracking-[0] whitespace-nowrap text-white">
                  <AnimatedNumber value={stats[0].numericValue} suffix="+" />
                </p>
                <p className="max-w-[151px] [font-family:'Lexend',Helvetica] text-base font-normal leading-[30px] tracking-[0] text-[#ffffffa1]">
                  {stats[0].label}
                </p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                transition={{ duration: 0.7, delay: 0.35 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.25 } }}
              >
                <Card className="w-full rounded-[30px] border-0 bg-[#ffffff0d] shadow-none backdrop-blur-[25px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(25px)_brightness(100%)]">
                  <CardContent className="flex min-h-[289px] flex-col px-[38px] pb-[40px] pt-[29px]">
                    <h3 className="max-w-[214px] [font-family:'Lexend',Helvetica] text-2xl font-normal leading-[39px] tracking-[0] text-white">
                      {metricCards[0].title}
                    </h3>
                    <div className="mt-[54px] flex items-start gap-[27px]">
                      <img
                        className="mt-[5px] h-[51px] w-[51px] shrink-0"
                        alt={metricCards[0].icon.alt}
                        src={metricCards[0].icon.src}
                      />
                      <div className="flex flex-col">
                        <p className="max-w-[137px] [font-family:'Lexend',Helvetica] text-base font-normal leading-[30px] tracking-[0] text-[#ffffffa1]">
                          {metricCards[0].description}
                        </p>
                        <button
                          type="button"
                          className="mt-[21px] h-auto w-fit [font-family:'Lexend',Helvetica] text-left text-base font-normal leading-[30px] tracking-[0] whitespace-nowrap text-white hover:underline transition-all"
                        >
                          Learn More
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            <div className="flex flex-col gap-[59px]">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                transition={{ duration: 0.7, delay: 0.5 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.25 } }}
              >
                <Card className="w-full rounded-[30px] border border-solid border-[#00b2ff] bg-transparent shadow-[0_0_30px_rgba(0,178,255,0.15)] shadow-none backdrop-blur-[25px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(25px)_brightness(100%)]">
                  <CardContent className="flex min-h-[289px] flex-col px-8 pb-[40px] pt-[29px]">
                    <h3 className="max-w-[214px] [font-family:'Lexend',Helvetica] text-2xl font-normal leading-[39px] tracking-[0] text-white">
                      {metricCards[1].title}
                    </h3>
                    <div className="mt-[54px] flex items-start gap-[34px]">
                      <img
                        className="mt-[5px] h-[51px] w-[51px] shrink-0"
                        alt={metricCards[1].icon.alt}
                        src={metricCards[1].icon.src}
                      />
                      <div className="flex flex-col">
                        <p className="max-w-[137px] [font-family:'Lexend',Helvetica] text-base font-normal leading-[30px] tracking-[0] text-[#ffffffa1]">
                          {metricCards[1].description}
                        </p>
                        <button
                          type="button"
                          className="mt-[21px] h-auto w-fit [font-family:'Lexend',Helvetica] text-left text-base font-normal leading-[30px] tracking-[0] whitespace-nowrap text-white hover:underline transition-all"
                        >
                          Learn More
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                transition={{ duration: 0.7, delay: 0.65 }}
                className="flex items-start gap-[19px] self-end"
              >
                <p className="mt-1.5 min-w-[109px] [font-family:'Lexend',Helvetica] text-[40px] font-normal leading-[37px] tracking-[0] whitespace-nowrap text-white">
                  <AnimatedNumber value={stats[1].numericValue} suffix="%" />
                </p>
                <p className="max-w-[151px] [font-family:'Lexend',Helvetica] text-base font-normal leading-[30px] tracking-[0] text-[#ffffffa1]">
                  {stats[1].label}
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
          style={{ transformOrigin: "left" }}
          className="flex w-full max-w-[757px] items-center gap-[52px] pl-0 sm:pl-2.5"
        >
          <Progress
            value={100}
            className="h-[13px] w-[408.57px] rounded-[100px] bg-transparent shadow-[0px_4px_92.3px_#00000008] [&>div]:bg-[#ffffffb8]"
          />
          <Progress
            value={100}
            className="h-[13px] w-[296.1px] rounded-[100px] bg-transparent [&>div]:bg-[#ffffff30]"
          />
        </motion.div>
      </div>
    </section>
  );
};
