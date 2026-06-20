"use client";

import { motion } from "framer-motion";
import { marqueeItems } from "./data";

export default function Marquee() {
  return (
    <section className="relative z-10 w-full overflow-hidden border-y border-white/10 bg-[#f7f3ec]">
      <motion.div
        className="flex whitespace-nowrap py-4 text-base font-black uppercase text-[#111318]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
          <span key={i} className="mx-8 flex items-center gap-3">
            <span className="h-2 w-2 bg-[#f04444]" />
            {item}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
