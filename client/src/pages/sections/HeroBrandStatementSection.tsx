import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Home", active: true },
  { label: "About", active: false },
  { label: "My Work", active: false },
  { label: "Service", active: false },
];

const stats = [
  { label: "Projects Crafted", value: "30+" },
  { label: "Audits Completed", value: "25+" },
];

export const HeroBrandStatementSection = (): JSX.Element => {
  return (
    <section className="relative w-full overflow-hidden bg-black">
      <div className="relative min-h-[520px] w-full sm:min-h-[620px] lg:min-h-[760px] xl:min-h-[880px]">
        <div className="absolute inset-0 bg-[#c4c4c4]" />
        <img
          className="absolute inset-0 h-full w-full object-cover object-center"
          alt="Chatgpt image jun"
          src="/figmaAssets/chatgpt-image-jun-2--2026--04-53-40-pm-1.png"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.71)_0%,rgba(0,0,0,0)_35%,rgba(0,0,0,0.54)_100%)]" />
        <div className="relative z-10 mx-auto flex min-h-[520px] w-full max-w-[1920px] flex-col px-5 pt-5 pb-6 sm:min-h-[620px] sm:px-8 sm:pt-8 sm:pb-8 lg:min-h-[760px] lg:px-16 lg:pt-10 lg:pb-10 xl:min-h-[880px] xl:px-[105px] xl:pt-[30px] xl:pb-[58px]">
          <header className="flex items-center justify-between gap-4">
            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-8 lg:gap-14 xl:gap-[83px]">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      className={`[font-family:'Lexend',Helvetica] text-base font-medium leading-4 whitespace-nowrap transition-opacity ${
                        item.active
                          ? "text-white"
                          : "text-[#ffffffa1] hover:text-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="ml-auto flex items-center gap-4 sm:gap-6 lg:gap-8">
              <button
                type="button"
                className="[font-family:'Lexend',Helvetica] text-sm font-medium leading-4 whitespace-nowrap text-white sm:text-base"
              >
                Register
              </button>
              <Button
                type="button"
                variant="ghost"
                className="h-auto rounded-lg border-0 bg-[#ffffff42] px-6 py-4 text-white backdrop-blur-2xl backdrop-brightness-[100%] hover:bg-[#ffffff52] hover:text-white sm:px-[34px] sm:py-[18px] [-webkit-backdrop-filter:blur(40px)_brightness(100%)]"
              >
                <span className="[font-family:'Lexend',Helvetica] text-sm font-medium leading-4 sm:text-base">
                  Contact Us
                </span>
              </Button>
            </div>
          </header>
          <div className="mt-14 flex flex-1 flex-col justify-between lg:mt-24 xl:mt-[131px]">
            <div className="max-w-[926px]">
              <p className="[font-family:'Lexend',Helvetica] text-sm font-bold leading-[30px] tracking-[8px] text-white sm:text-base sm:tracking-[10.08px]">
                CREATIVE FREELANCER
              </p>
              <h1 className="mt-4 max-w-[926px] [font-family:'Lexend',Helvetica] text-[34px] font-medium leading-[1.08] text-white sm:mt-5 sm:text-[48px] md:text-[60px] lg:text-[76px] xl:text-[100px] xl:leading-[130px]">
                WE DON&apos;T JUST DESIGN WE BUILD BRANDS.
              </h1>
              <Button
                type="button"
                variant="ghost"
                className="mt-6 h-auto rounded-lg border-0 bg-[#ffffff42] px-6 py-4 text-white backdrop-blur-2xl backdrop-brightness-[100%] hover:bg-[#ffffff52] hover:text-white sm:mt-8 sm:w-40 sm:px-[34px] sm:py-[18px] [-webkit-backdrop-filter:blur(40px)_brightness(100%)]"
              >
                <span className="[font-family:'Lexend',Helvetica] text-sm font-medium leading-4 sm:text-base">
                  Get Started
                </span>
              </Button>
            </div>
            <div className="mt-10 flex justify-end sm:mt-14 lg:mt-20 xl:mt-[194px]">
              <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:gap-16 xl:gap-[100px]">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex min-w-[120px] items-start gap-4"
                  >
                    <span className="mt-2.5 h-[11px] w-[11px] shrink-0 rounded-full bg-white" />
                    <div className="flex flex-col">
                      <p className="[font-family:'Lexend',Helvetica] text-xs font-medium leading-[30px] whitespace-nowrap text-white sm:text-sm lg:text-base">
                        {stat.label}
                      </p>
                      <p className="[font-family:'Lexend',Helvetica] text-[36px] font-medium leading-none whitespace-nowrap text-white sm:text-[48px] lg:text-[56px] xl:text-[64px] xl:leading-[64px]">
                        {stat.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
