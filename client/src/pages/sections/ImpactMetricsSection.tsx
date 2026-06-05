import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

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
  },
  {
    value: "99.9%",
    label: "Projects reach final approval",
  },
];

export const ImpactMetricsSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-5 py-0 text-white sm:px-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-[1512px] flex-col gap-8 lg:gap-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,752px)_minmax(0,1fr)] lg:items-start lg:gap-[73px]">
          <header className="max-w-[752px]">
            <h2 className="[font-family:'Lexend',Helvetica] text-[38px] font-normal leading-[1.1] tracking-[0] text-white sm:text-[52px] md:text-[64px] lg:text-[80px] lg:leading-[124px]">
              DESIGN THAT THINKS BEFORE IT SPEAKS.
            </h2>
          </header>
          <div className="grid grid-cols-1 gap-6 pt-1 md:grid-cols-2 lg:grid-cols-[319px_319px] lg:justify-end lg:gap-[53px]">
            <div className="flex flex-col gap-10 lg:pt-[189px]">
              <div className="flex items-start gap-[27px]">
                <p className="mt-1.5 min-w-[94px] [font-family:'Lexend',Helvetica] text-[40px] font-normal leading-[37px] tracking-[0] whitespace-nowrap text-white">
                  {stats[0].value}
                </p>
                <p className="max-w-[151px] [font-family:'Lexend',Helvetica] text-base font-normal leading-[30px] tracking-[0] text-[#ffffffa1]">
                  {stats[0].label}
                </p>
              </div>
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
                        className="mt-[21px] h-auto w-fit [font-family:'Lexend',Helvetica] text-left text-base font-normal leading-[30px] tracking-[0] whitespace-nowrap text-white"
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="flex flex-col gap-[59px]">
              <Card className="w-full rounded-[30px] border border-solid border-[#00b2ff] bg-transparent shadow-none backdrop-blur-[25px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(25px)_brightness(100%)]">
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
                        className="mt-[21px] h-auto w-fit [font-family:'Lexend',Helvetica] text-left text-base font-normal leading-[30px] tracking-[0] whitespace-nowrap text-white"
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <div className="flex items-start gap-[19px] self-end">
                <p className="mt-1.5 min-w-[109px] [font-family:'Lexend',Helvetica] text-[40px] font-normal leading-[37px] tracking-[0] whitespace-nowrap text-white">
                  {stats[1].value}
                </p>
                <p className="max-w-[151px] [font-family:'Lexend',Helvetica] text-base font-normal leading-[30px] tracking-[0] text-[#ffffffa1]">
                  {stats[1].label}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full max-w-[757px] items-center gap-[52px] pl-0 sm:pl-2.5">
          <Progress
            value={100}
            className="h-[13px] w-[408.57px] rounded-[100px] bg-transparent shadow-[0px_4px_92.3px_#00000008] [&>div]:bg-[#ffffffb8]"
          />
          <Progress
            value={100}
            className="h-[13px] w-[296.1px] rounded-[100px] bg-transparent [&>div]:bg-[#ffffff30]"
          />
        </div>
      </div>
    </section>
  );
};
