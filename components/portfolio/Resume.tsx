"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2 } from "lucide-react";
import { certifications, highlights, timeline } from "./data";

export default function Resume() {
  return (
    <section
      id="experience"
      className="section-sweep relative overflow-hidden bg-[#101010] px-5 py-24 md:py-32"
    >
      <p className="portfolio-outline pointer-events-none absolute -left-4 top-10 text-[92px] font-black uppercase leading-none opacity-70 md:text-[170px]">
        Resume
      </p>
      <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative z-10 lg:sticky lg:top-28 lg:h-fit">
          <p className="mb-5 text-sm font-black uppercase text-[#E72F2F]">
            Resume
          </p>
          <h2 className="text-5xl font-black uppercase leading-none md:text-8xl">
            Experience <br /> Snapshot
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-white/62">
            Practical full-stack experience across frontend interfaces, API
            integration, MongoDB-backed content, testing, debugging and Agile
            collaboration.
          </p>

          <div className="mt-10 grid gap-3">
            {highlights.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="flex gap-3 border-b border-white/12 py-4 text-sm leading-6 text-white/72"
              >
                <CheckCircle2
                  size={18}
                  className="mt-1 shrink-0 text-[#E72F2F]"
                />
                {item}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <div className="absolute bottom-0 left-[18px] top-0 hidden w-px bg-white/14 md:block" />
          {timeline.map((item, index) => (
            <motion.article
              key={`${item.title}-${item.place}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="relative mb-12 md:pl-16"
            >
              <span className="absolute left-0 top-2 hidden h-9 w-9 rounded-full bg-[#E72F2F] shadow-[0_0_0_8px_rgba(231,47,47,0.13)] md:block" />
              <div className="border-t border-white/18 pt-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase text-[#E72F2F]">
                      {item.type}
                    </p>
                    <h3 className="mt-4 text-4xl font-black uppercase leading-tight text-white md:text-5xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-bold text-white/55">
                      {item.place}
                    </p>
                  </div>
                  <p className="rounded-full border border-white/15 px-4 py-2 text-xs font-black uppercase text-white/55">
                    {item.period}
                  </p>
                </div>

                <ul className="mt-6 grid gap-3 md:grid-cols-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="text-sm leading-6 text-white/66"
                    >
                      <span className="mr-2 text-[#E72F2F]">/</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}

          <motion.article
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative overflow-hidden bg-[#E72F2F] px-6 py-8 text-white md:ml-16"
            style={{ clipPath: "polygon(0 0, 100% 8%, 100% 100%, 0 92%)" }}
          >
            <p className="inline-flex items-center gap-2 text-sm font-black uppercase">
              <Award size={18} /> Certifications
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {certifications.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-black uppercase text-white/88"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
