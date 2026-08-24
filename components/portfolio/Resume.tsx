"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2, Download, MapPin } from "lucide-react";
import { certifications, highlights, profile, timeline } from "./data";

export default function Resume() {
  return (
    <section id="experience" className="relative z-10 bg-[#f5efe6] py-20 text-[#171111] sm:py-28 lg:py-32">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 1, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-28 lg:h-fit"
          >
            <p className="paper-label text-[#861c21]">Experience / Notes</p>
            <h2 className="display-type mt-5 max-w-xl text-[clamp(3.1rem,6.1vw,6.2rem)] leading-[0.83]">
              Building creative digital experiences.
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-[#171111]/68">
              Professional experience building responsive, visually engaging
              and interactive web applications using Next.js, React.js,
              TypeScript, JavaScript, GSAP, Remix and MongoDB.
            </p>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-2 bg-[#171111] px-5 py-3.5 text-xs font-black uppercase tracking-[0.12em] text-[#fffdf9] transition hover:-translate-y-1 hover:bg-[#861c21]"
            >
              Download resume
              <Download size={17} className="transition-transform group-hover:translate-y-0.5" />
            </a>

            <div className="mt-12 border-t border-[#171111]/18 pt-5">
              <p className="text-[0.65rem] font-black uppercase tracking-[0.16em] text-[#861c21]">
                The short version
              </p>
              <p className="mt-3 max-w-sm text-sm leading-7 text-[#171111]/66">
                I enjoy translating loose ideas and visual direction into
                responsive front-end experiences that are ready to ship.
              </p>
            </div>
          </motion.div>

          <div>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06 } },
              }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {highlights.map((item, index) => (
                <motion.article
                  key={item}
                  variants={{
                    hidden: { opacity: 1, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                  className="paper-card min-h-38 p-5"
                >
                  <div className="relative z-10 flex gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#861c21] text-[#fffdf9]">
                      <CheckCircle2 size={15} />
                    </span>
                    <div>
                      <p className="text-[0.6rem] font-black uppercase tracking-[0.14em] text-[#861c21]">
                        0{index + 1} / Detail
                      </p>
                      <p className="mt-2 text-sm leading-6 text-[#171111]/72">{item}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            <div className="relative mt-12 space-y-0 border-t border-[#171111]/20">
              {timeline.map((item, index) => (
                <motion.article
                  key={`${item.title}-${item.place}`}
                  initial={{ opacity: 1, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.62, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative grid gap-6 border-b border-[#171111]/20 py-8 md:grid-cols-[0.3fr_0.7fr] md:gap-8 md:py-10"
                >
                  <div>
                    <p className="paper-label text-[#861c21]">{item.type}</p>
                    <p className="mt-4 inline-flex border border-[#171111]/18 bg-[#fffdf9] px-3 py-2 text-[0.62rem] font-black uppercase tracking-[0.12em] text-[#171111]/68">
                      {item.period}
                    </p>
                  </div>

                  <div>
                    <h3 className="display-type text-[clamp(2.1rem,4.1vw,4.5rem)] leading-[0.86] text-[#171111] transition-colors group-hover:text-[#861c21]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base font-bold text-[#171111]/72">{item.place}</p>

                    {item.location && (
                      <p className="mt-2 flex items-center gap-2 text-xs font-medium text-[#171111]/56">
                        <MapPin size={14} />
                        {item.location}
                      </p>
                    )}

                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {item.points.map((point) => (
                        <li key={point} className="flex gap-2 text-sm leading-6 text-[#171111]/68">
                          <span className="mt-0.5 text-[#861c21]">✦</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.article
              initial={{ opacity: 1, y: 26, rotate: -1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="paper-card mt-8 bg-[#e7b43e] p-6 sm:p-8"
            >
              <div className="relative z-10">
                <p className="paper-label text-[#171111]">
                  <Award size={17} />
                  Certifications
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {certifications.map((item) => (
                    <span
                      key={item}
                      className="border border-[#171111]/22 bg-[#fffdf9] px-3 py-2 text-[0.65rem] font-black uppercase tracking-[0.1em] text-[#171111]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
