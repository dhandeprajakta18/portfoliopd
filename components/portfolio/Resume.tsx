"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, CheckCircle2, Download, MapPin } from "lucide-react";
import { certifications, highlights, profile, timeline } from "./data";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Resume() {
  const shouldReduceMotion = useReducedMotion();
  const reveal = shouldReduceMotion ? false : { opacity: 0, y: 20 };

  return (
    <section id="experience" className="relative z-10 py-16 sm:py-24 lg:py-28">
      <div className="section-shell">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[0.76fr_1.24fr] lg:gap-12">
          <motion.div
            initial={reveal}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65, ease }}
            className="film-panel h-fit p-6 sm:p-8 lg:sticky lg:top-28 lg:p-10"
          >
            <p className="paper-label text-[#861b17]">Experience / notes</p>
            <h2 className="display-type mt-5 max-w-xl text-[clamp(2.9rem,5.2vw,5.6rem)] leading-[0.83] text-[#151311]">
              Building creative digital experiences.
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-[#151311]/68">
              Professional experience building responsive, visually engaging
              web applications using Next.js, React, TypeScript, JavaScript,
              GSAP, Remix and MongoDB.
            </p>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-2 bg-[#151311] px-5 py-3.5 text-xs font-black uppercase tracking-[0.12em] text-[#fbfaf7] transition-colors duration-300 hover:bg-[#861b17]"
            >
              Download resume
              <Download
                size={17}
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>

            <div className="mt-12 border-t border-[#151311]/18 pt-5">
              <p className="text-[0.62rem] font-black uppercase tracking-[0.16em] text-[#861b17]">
                The short version
              </p>
              <p className="mt-3 max-w-sm text-sm leading-7 text-[#151311]/66">
                I translate loose ideas and visual direction into responsive
                front-end experiences that are ready to ship.
              </p>
            </div>
          </motion.div>

          <div className="space-y-7">
            <motion.div
              initial={reveal}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.62, ease }}
              className="film-panel p-5 sm:p-6"
            >
              <p className="paper-label text-[#861b17]">Capabilities in practice</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {highlights.map((item, index) => (
                  <div
                    key={item}
                    className="flex gap-3 border border-[#151311]/16 bg-[#efede8] p-4"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center bg-[#861b17] text-[#fbfaf7]">
                      <CheckCircle2 size={15} />
                    </span>
                    <div>
                      <p className="text-[0.58rem] font-black uppercase tracking-[0.13em] text-[#861b17]">
                        0{index + 1} / Detail
                      </p>
                      <p className="mt-2 text-sm leading-6 text-[#151311]/72">{item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={reveal}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease }}
              className="film-panel p-6 sm:p-8"
            >
              <div className="flex items-end justify-between gap-5 border-b border-[#151311]/18 pb-5">
                <div>
                  <p className="paper-label text-[#861b17]">Timeline</p>
                  <h3 className="display-type mt-3 text-3xl leading-none text-[#151311] sm:text-4xl">
                    Selected experience
                  </h3>
                </div>
                <span className="display-type text-4xl leading-none text-[#861b17]/24">06</span>
              </div>

              <div className="relative mt-1">
                {timeline.map((item, index) => (
                  <motion.article
                    key={`${item.title}-${item.place}`}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.14 }}
                    transition={{ duration: 0.55, delay: index * 0.05, ease }}
                    className="group grid grid-cols-1 gap-6 border-b border-[#151311]/18 py-8 last:border-b-0 md:grid-cols-[0.28fr_0.72fr] md:gap-8"
                  >
                    <div>
                      <p className="paper-label text-[#861b17]">{item.type}</p>
                      <p className="mt-4 inline-flex border border-[#151311]/18 bg-[#efede8] px-3 py-2 text-[0.6rem] font-black uppercase tracking-[0.12em] text-[#151311]/68">
                        {item.period}
                      </p>
                    </div>

                    <div>
                      <h3 className="display-type text-[clamp(2rem,3.9vw,4.2rem)] leading-[0.86] text-[#151311] transition-colors duration-300 group-hover:text-[#861b17]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-base font-semibold text-[#151311]/72">{item.place}</p>

                      {item.location && (
                        <p className="mt-2 flex items-center gap-2 text-xs font-medium text-[#151311]/56">
                          <MapPin size={14} />
                          {item.location}
                        </p>
                      )}

                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-2 text-sm leading-6 text-[#151311]/68">
                            <span className="mt-0.5 text-[#861b17]">—</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>

            <motion.article
              initial={reveal}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease }}
              className="relative overflow-hidden border border-[#151311] bg-[#861b17] p-6 text-[#fbfaf7] sm:p-8"
            >
              <div className="absolute inset-y-0 right-5 w-1.5 bg-[repeating-linear-gradient(to_bottom,#fbfaf7_0_0.55rem,transparent_0.55rem_1.15rem)] opacity-70" aria-hidden />
              <div className="relative z-10">
                <p className="paper-label text-[#fbfaf7]">
                  <Award size={16} />
                  Certifications
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {certifications.map((item) => (
                    <span
                      key={item}
                      className="border border-[#fbfaf7]/38 bg-[#fbfaf7]/10 px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-[#fbfaf7]"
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
