"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2, Download } from "lucide-react";
import { certifications, highlights, profile, timeline } from "./data";

export default function Resume() {
  return (
    <section
      id="experience"
      className="section-sweep relative z-10 overflow-hidden bg-[#111318] py-20 md:py-28"
    >
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative z-10 lg:sticky lg:top-28 lg:h-fit">
            <h2 className="text-[clamp(2.8rem,8vw,7.1rem)] font-black uppercase leading-[0.88]">
              Experience with real product work.
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-white/64">
              Practical full-stack experience across frontend interfaces, API
              integration, MongoDB-backed content, testing, debugging and Agile
              collaboration.
            </p>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 bg-white px-6 py-4 text-sm font-black uppercase text-[#111318] transition hover:-translate-y-1 hover:bg-[#f04444] hover:text-white"
            >
              Download Resume
              <Download size={18} />
            </a>
          </div>

          <div className="relative z-10">
            <div className="grid gap-3 md:grid-cols-2">
              {highlights.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.04 }}
                  className="soft-panel flex gap-3 p-5 text-sm leading-6 text-white/70"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-1 shrink-0 text-[#f04444]"
                  />
                  {item}
                </motion.div>
              ))}
            </div>

            <div className="mt-10">
              {timeline.map((item, index) => (
                <motion.article
                  key={`${item.title}-${item.place}`}
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  className="group relative border-t border-white/14 py-8 md:grid md:grid-cols-[0.34fr_0.66fr] md:gap-8"
                >
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f04444]">
                      {item.type}
                    </p>
                    <p className="mt-4 inline-flex border border-white/14 px-4 py-2 text-xs font-black uppercase text-white/56">
                      {item.period}
                    </p>
                  </div>
                  <div>
                    <h3 className="mt-5 text-3xl font-black uppercase leading-tight text-white transition group-hover:text-[#f04444] md:mt-0 md:text-5xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-bold text-white/50">
                      {item.place}
                    </p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="text-sm leading-6 text-white/64"
                        >
                          <span className="mr-2 text-[#f04444]">/</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.article
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative mt-5 overflow-hidden bg-[#f04444] p-6 text-white md:p-8"
              style={{ clipPath: "polygon(0 0, 100% 8%, 96% 100%, 0 100%)" }}
            >
              <p className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em]">
                <Award size={18} /> Certifications
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {certifications.map((item) => (
                  <span
                    key={item}
                    className="border border-white/20 bg-white/12 px-4 py-2 text-xs font-black uppercase text-white/88"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
