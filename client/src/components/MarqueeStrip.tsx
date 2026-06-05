import { motion } from "framer-motion";

const items = [
  "GRAPHIC DESIGN",
  "VIDEO EDITING",
  "SOCIAL MEDIA",
  "UI/UX DESIGN",
  "PRINT MEDIA",
  "FM ADVERTISING",
  "BRAND IDENTITY",
  "WEB DEVELOPMENT",
];

export function MarqueeStrip() {
  const doubled = [...items, ...items];
  return (
    <div className="relative w-full overflow-hidden border-y border-white/10 bg-white/[0.03] py-4 my-2">
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-['Lexend',Helvetica] text-[13px] font-medium tracking-[4px] text-white/40 uppercase"
          >
            {item}
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#00b2ff]/60 mx-2" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
