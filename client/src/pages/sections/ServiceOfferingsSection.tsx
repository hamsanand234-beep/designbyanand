import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const serviceRows = [
  [
    {
      title: "Graphic Design",
      description:
        "We create visually compelling designs that capture attention and communicate your brand message effectively",
      imageSrc: null,
      imageAlt: "",
    },
    {
      title: "Video Editing & Motion Graphics",
      description:
        "Transforming raw footage into professional content that captivates audiences and drives engagement.",
      imageSrc: null,
      imageAlt: "",
    },
    {
      title: "Social Media Marketing",
      description:
        "Helping businesses grow their online presence through strategic content and performance-driven marketing.",
      imageSrc: null,
      imageAlt: "",
    },
  ],
  [
    {
      title: "UI/UX Design",
      description:
        "Creating intuitive and modern digital experiences focused on usability, aesthetics, and conversions.",
      imageSrc: null,
      imageAlt: "",
    },
    {
      title: "Print Media",
      description:
        "Designing high-quality print materials that leave a lasting impression on your audience.",
      imageSrc: "/figmaAssets/captive-portal.png",
      imageAlt: "Captive portal",
    },
    {
      title: "FM Advertising",
      description:
        "Creating impactful FM advertising campaigns that connect brands with local audiences",
      imageSrc: "/figmaAssets/fm-1.png",
      imageAlt: "Fm",
    },
  ],
];

const paginationDots = [false, true, false, false];

type ServiceCardProps = {
  title: string;
  description: string;
  imageSrc: string | null;
  imageAlt: string;
  index: number;
  inView: boolean;
};

function ServiceCard({ title, description, imageSrc, imageAlt, index, inView }: ServiceCardProps): JSX.Element {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="h-full"
    >
      <Card className="h-full rounded-[20px] border-[3px] border-solid border-[#0004ff] bg-[#ffffff0d] shadow-none backdrop-blur-[25px] backdrop-brightness-[100%] hover:border-[#4466ff] hover:shadow-[0_0_40px_rgba(0,4,255,0.25)] transition-all duration-300 [-webkit-backdrop-filter:blur(25px)_brightness(100%)]">
        <CardContent className="flex h-full min-h-[462px] flex-col items-center px-6 pb-8 pt-[43px] text-center sm:px-8">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            transition={{ duration: 0.3 }}
            className="flex h-[83px] w-[83px] items-center justify-center rounded-full bg-[#ffffff42] backdrop-blur-2xl backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(40px)_brightness(100%)]"
          >
            {imageSrc ? (
              <img
                className="h-[46px] w-[46px] object-contain"
                alt={imageAlt}
                src={imageSrc}
              />
            ) : null}
          </motion.div>
          <h3 className="mt-[54px] [font-family:'Lexend',Helvetica] text-2xl font-medium leading-[30px] tracking-[0] text-white">
            {title}
          </h3>
          <p className="mt-[30px] max-w-[328px] [font-family:'Lexend',Helvetica] text-base font-normal leading-[30px] tracking-[0] text-[#ffffffa1]">
            {description}
          </p>
          <Button
            type="button"
            variant="link"
            className="mt-auto h-auto p-0 [font-family:'Lexend',Helvetica] text-base font-normal leading-[30px] tracking-[0] text-white no-underline hover:text-blue-400 hover:no-underline transition-colors"
          >
            Learn More →
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function SliderIndicator(): JSX.Element {
  return (
    <div
      className="flex h-[13px] items-center justify-center gap-[15px]"
      aria-label="Service pagination"
    >
      {paginationDots.map((isActive, index) => (
        <button
          key={`pagination-dot-${index}`}
          type="button"
          aria-pressed={isActive}
          aria-label={`Go to service group ${index + 1}`}
          className={
            isActive
              ? "h-[13px] w-[45.5px] rounded-lg bg-[#ffffffa8] transition-all"
              : "h-[13px] w-[13px] rounded-[6.5px] bg-[#ffffff40] hover:bg-[#ffffff60] transition-all"
          }
        />
      ))}
    </div>
  );
}

export const ServiceOfferingsSection = (): JSX.Element => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="services" ref={ref} className="relative w-full px-5 py-12 sm:px-8 md:px-12 lg:px-16 xl:px-20">
      <div className="mx-auto flex w-full max-w-[1502px] flex-col items-center">
        <motion.header
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
          className="flex w-full max-w-[808px] justify-center"
        >
          <h2 className="[font-family:'Lexend',Helvetica] text-center text-[34px] font-normal leading-[48px] tracking-[0] text-white sm:text-[48px] sm:leading-[72px] lg:text-[64px] lg:leading-[96px] xl:text-[80px] xl:leading-[124px]">
            SERVICES FORGED
            <br />
            IN FOCUS
          </h2>
        </motion.header>

        <div className="mt-[56px] flex w-full flex-col items-center gap-[32.5px] lg:mt-[123px]">
          <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-2 xl:grid-cols-3 xl:gap-x-[29px]">
            {serviceRows[0].map((service, i) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                imageSrc={service.imageSrc}
                imageAlt={service.imageAlt}
                index={i}
                inView={inView}
              />
            ))}
          </div>
          <SliderIndicator />
          <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-2 xl:grid-cols-3 xl:gap-x-[29px] xl:pt-[32.3px]">
            {serviceRows[1].map((service, i) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                imageSrc={service.imageSrc}
                imageAlt={service.imageAlt}
                index={i + 3}
                inView={inView}
              />
            ))}
          </div>
          <SliderIndicator />
        </div>
      </div>
    </section>
  );
};
