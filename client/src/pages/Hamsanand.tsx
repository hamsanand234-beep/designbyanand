import { Card, CardContent } from "@/components/ui/card";
import { FounderIntroSection } from "./sections/FounderIntroSection";
import { HeroBrandStatementSection } from "./sections/HeroBrandStatementSection";
import { ImpactMetricsSection } from "./sections/ImpactMetricsSection";
import { ServiceOfferingsSection } from "./sections/ServiceOfferingsSection";

const posterRows = [
  [
    {
      src: "/figmaAssets/stall-1-1.png",
      alt: "Stall",
      className: "w-full max-w-[709px]",
    },
    {
      src: "/figmaAssets/dabba-beat-2-1.png",
      alt: "Dabba beat",
      className: "w-full max-w-[705px]",
    },
  ],
  [
    {
      src: "/figmaAssets/stall-2-1.png",
      alt: "Stall",
      className: "w-full max-w-[619px]",
    },
    {
      src: "/figmaAssets/10-x-8-1.png",
      alt: "Element x",
      className: "w-full max-w-[774px]",
    },
  ],
];

const singlePosterSections = [
  {
    title: "POWER HOUSE PARTY",
    image: {
      src: "/figmaAssets/power-house-party-2026-final-jpg-1.png",
      alt: "Power HOUSE PARTY",
      className: "w-full max-w-[803px]",
    },
  },
  {
    title: "RAJ DURAIS ATHER",
    images: [
      {
        src: "/figmaAssets/savevid-net-621647905-17995045862904435-5384649739649805361-n-1.png",
        alt: "Savevid net",
        className: "w-full max-w-[769px]",
      },
      {
        src: "/figmaAssets/whatsapp-image-2026-06-05-at-10-47-18-am-1.png",
        alt: "Whatsapp image",
        className: "w-full max-w-[616px]",
      },
    ],
  },
  {
    title: "WALKATHON",
    image: {
      src: "/figmaAssets/savevid-net-580969233-18077149901150015-8627297352102196544-n-1.png",
      alt: "Savevid net",
      className: "w-full max-w-[1080px]",
    },
  },
];

const serviceIcons = [
  {
    src: "/figmaAssets/curve-1.png",
    alt: "Curve",
    className: "h-[54px] w-[54px]",
  },
  {
    src: "/figmaAssets/music-edition-1.png",
    alt: "Music edition",
    className: "h-[46px] w-[46px]",
  },
  {
    src: "/figmaAssets/bullhorn-1.png",
    alt: "Bullhorn",
    className: "h-[54px] w-[54px]",
  },
  {
    src: "/figmaAssets/web-design-1.png",
    alt: "Web design",
    className: "h-[46px] w-[46px]",
  },
];

export const Hamsanand = (): JSX.Element => {
  return (
    <main className="w-full bg-[#0f0f0f] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-[1887px] flex-col">
        <header className="w-full px-4 pt-[30px] sm:px-8 lg:px-[85px]">
          <img
            className="h-auto w-[140px] sm:w-[170px] lg:w-[196px]"
            alt="Logo WHITE"
            src="/figmaAssets/logo-white-1.png"
          />
        </header>
        <HeroBrandStatementSection />
        <FounderIntroSection />
        <ImpactMetricsSection />
        <section
          aria-label="Service offerings"
          className="w-full px-4 pt-6 sm:px-8 lg:px-[85px]"
        >
          <div className="mb-8 flex flex-wrap items-center justify-center gap-10 lg:gap-20">
            {serviceIcons.map((icon) => (
              <img
                key={icon.src}
                className={`${icon.className} object-cover`}
                alt={icon.alt}
                src={icon.src}
              />
            ))}
          </div>
          <ServiceOfferingsSection />
        </section>
        <section
          aria-labelledby="my-work-title"
          className="w-full px-4 pb-16 pt-12 sm:px-8 lg:px-[85px] lg:pb-24"
        >
          <div className="mx-auto flex w-full max-w-[1520px] flex-col items-center">
            <h2
              id="my-work-title"
              className="[font-family:'Lexend',Helvetica] text-center text-[52px] font-normal leading-[1.05] tracking-[0] text-white sm:text-[72px] lg:text-[130px] lg:leading-[124px]"
            >
              MY WORK
            </h2>
            <div className="mt-10 flex w-full flex-col items-center gap-10 lg:mt-16 lg:gap-14">
              <div className="flex flex-col items-center gap-6">
                <h3 className="[font-family:'Lexend',Helvetica] text-center text-[34px] font-normal leading-tight tracking-[0] text-white sm:text-[52px] lg:text-[80px] lg:leading-[124px]">
                  POSTERS
                </h3>
                <h4 className="[font-family:'Lexend',Helvetica] text-center text-[20px] font-normal leading-tight tracking-[0] text-white sm:text-[34px] lg:text-[80px] lg:leading-[124px]">
                  ARANGAM ADHIRATTUME
                </h4>
              </div>
              <div className="flex w-full flex-col gap-10">
                {posterRows.map((row, rowIndex) => (
                  <div
                    key={`poster-row-${rowIndex}`}
                    className="grid w-full grid-cols-1 place-items-center gap-8 lg:grid-cols-2 lg:gap-10"
                  >
                    {row.map((poster) => (
                      <Card
                        key={poster.src}
                        className="w-full border-0 bg-transparent shadow-none"
                      >
                        <CardContent className="flex items-center justify-center p-0">
                          <img
                            className={`${poster.className} h-auto object-cover`}
                            alt={poster.alt}
                            src={poster.src}
                          />
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-12 flex w-full flex-col items-center gap-12 lg:mt-16 lg:gap-16">
              {singlePosterSections.map((section) => (
                <section
                  key={section.title}
                  className="flex w-full flex-col items-center gap-6 lg:gap-8"
                >
                  <h3 className="[font-family:'Lexend',Helvetica] text-center text-[20px] font-normal leading-tight tracking-[0] text-white sm:text-[34px] lg:text-[80px] lg:leading-[124px]">
                    {section.title}
                  </h3>
                  {"image" in section ? (
                    <Card className="w-full border-0 bg-transparent shadow-none">
                      <CardContent className="flex items-center justify-center p-0">
                        <img
                          className={`${section.image.className} h-auto object-cover`}
                          alt={section.image.alt}
                          src={section.image.src}
                        />
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="grid w-full grid-cols-1 place-items-center gap-8 lg:grid-cols-2 lg:gap-10">
                      {section.images.map((image) => (
                        <Card
                          key={image.src}
                          className="w-full border-0 bg-transparent shadow-none"
                        >
                          <CardContent className="flex items-center justify-center p-0">
                            <img
                              className={`${image.className} h-auto object-cover`}
                              alt={image.alt}
                              src={image.src}
                            />
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
