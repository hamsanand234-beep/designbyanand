import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const navItems = [
  { label: "Home", href: "#home", active: true },
  { label: "About", href: "#about", active: false },
  { label: "My Work", href: "#work", active: false },
  { label: "Service", href: "#services", active: false },
];

const stats = [
  { label: "Projects Crafted", value: "30+" },
  { label: "Audits Completed", value: "25+" },
];

function scrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export const HeroBrandStatementSection = (): JSX.Element => {
  return (
    <section id="home" className="relative w-full overflow-hidden bg-black">
      <div className="relative min-h-[520px] w-full sm:min-h-[620px] lg:min-h-[760px] xl:min-h-[880px]">
        <div className="absolute inset-0 bg-[#c4c4c4]" />
        <motion.img
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover object-center"
          alt="Chatgpt image jun"
          src="/figmaAssets/chatgpt-image-jun-2--2026--04-53-40-pm-1.png"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.71)_0%,rgba(0,0,0,0)_35%,rgba(0,0,0,0.54)_100%)]" />

        {/* Animated ambient orbs */}
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[10%] top-[20%] h-[300px] w-[300px] rounded-full bg-blue-600 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 25, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute right-[15%] bottom-[20%] h-[250px] w-[250px] rounded-full bg-purple-600 blur-[100px]"
        />

        <div className="relative z-10 mx-auto flex min-h-[520px] w-full max-w-[1920px] flex-col px-5 pt-5 pb-6 sm:min-h-[620px] sm:px-8 sm:pt-8 sm:pb-8 lg:min-h-[760px] lg:px-16 lg:pt-10 lg:pb-10 xl:min-h-[880px] xl:px-[105px] xl:pt-[30px] xl:pb-[58px]">
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex items-center justify-between gap-4"
          >
            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-8 lg:gap-14 xl:gap-[83px]">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.08 }}
                  >
                    <button
                      type="button"
                      onClick={() => scrollTo(item.href)}
                      className={`[font-family:'Lexend',Helvetica] text-base font-medium leading-4 whitespace-nowrap transition-all duration-300 ${
                        item.active
                          ? "text-white"
                          : "text-[#ffffffa1] hover:text-white hover:scale-105"
                      }`}
                    >
                      {item.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="ml-auto flex items-center gap-4 sm:gap-6 lg:gap-8">
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                type="button"
                onClick={() => scrollTo("#contact")}
                className="[font-family:'Lexend',Helvetica] text-sm font-medium leading-4 whitespace-nowrap text-white sm:text-base hover:opacity-80 transition-opacity"
              >
                Register
              </motion.button>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
              >
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => scrollTo("#contact")}
                  className="h-auto rounded-lg border-0 bg-[#ffffff42] px-6 py-4 text-white backdrop-blur-2xl backdrop-brightness-[100%] hover:bg-[#ffffff62] hover:text-white hover:scale-105 transition-all sm:px-[34px] sm:py-[18px] [-webkit-backdrop-filter:blur(40px)_brightness(100%)]"
                >
                  <span className="[font-family:'Lexend',Helvetica] text-sm font-medium leading-4 sm:text-base">
                    Contact Us
                  </span>
                </Button>
              </motion.div>
            </div>
          </motion.header>

          <div className="mt-14 flex flex-1 flex-col justify-between lg:mt-24 xl:mt-[131px]">
            <div className="max-w-[926px]">
              <motion.p
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="[font-family:'Lexend',Helvetica] text-sm font-bold leading-[30px] tracking-[8px] text-white sm:text-base sm:tracking-[10.08px]"
              >
                CREATIVE FREELANCER
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.8, ease: "easeOut" }}
                className="mt-4 max-w-[926px] [font-family:'Lexend',Helvetica] text-[34px] font-medium leading-[1.08] text-white sm:mt-5 sm:text-[48px] md:text-[60px] lg:text-[76px] xl:text-[100px] xl:leading-[130px]"
              >
                WE DON&apos;T JUST DESIGN WE BUILD BRANDS.
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
              >
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => scrollTo("#contact")}
                  className="mt-6 h-auto rounded-lg border-0 bg-[#ffffff42] px-6 py-4 text-white backdrop-blur-2xl backdrop-brightness-[100%] hover:bg-[#ffffff62] hover:text-white hover:scale-105 transition-all sm:mt-8 sm:w-40 sm:px-[34px] sm:py-[18px] [-webkit-backdrop-filter:blur(40px)_brightness(100%)]"
                >
                  <span className="[font-family:'Lexend',Helvetica] text-sm font-medium leading-4 sm:text-base">
                    Get Started
                  </span>
                </Button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.3 }}
              className="mt-10 flex justify-end sm:mt-14 lg:mt-20 xl:mt-[194px]"
            >
              <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:gap-16 xl:gap-[100px]">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4 + i * 0.15, type: "spring", stiffness: 200 }}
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
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
