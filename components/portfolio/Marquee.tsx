"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Asterisk } from "lucide-react";
import { marqueeItems } from "./data";

export default function Marquee() {
  const [paused, setPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const tickerItems = [...marqueeItems, ...marqueeItems];

  return (
    <section className="relative z-10 overflow-hidden border-y border-[#151311] bg-[#861b17] py-4 text-[#fbfaf7] sm:py-5">
      <p className="sr-only">
        Skills and focus areas: {marqueeItems.join(", ")}.
      </p>
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="overflow-hidden"
      >
        <motion.div
          aria-hidden
          animate={
            paused || shouldReduceMotion ? { x: "0%" } : { x: ["0%", "-50%"] }
          }
          transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center whitespace-nowrap"
        >
          {tickerItems.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="display-type mx-5 inline-flex items-center gap-5 text-xl leading-none sm:mx-8 sm:text-3xl"
            >
              <Asterisk size={16} className="text-[#fbfaf7]/58" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
