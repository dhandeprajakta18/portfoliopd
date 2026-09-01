"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, GitBranch, Link2, Mail } from "lucide-react";
import Image from "next/image";
import { metrics, profile } from "./data";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const reveal = shouldReduceMotion ? false : { opacity: 0, y: 22 };

  return (
    <section
      id="home"
      className="relative z-10 pb-16 pt-24 sm:pb-24 sm:pt-28 lg:pb-28 lg:pt-32"
    >
      <div className="section-shell">
        <div className="film-panel px-5 py-7 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.78fr)] lg:items-center lg:gap-14">
            <div className="relative order-2 lg:order-1">
              <motion.p
                initial={reveal}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, ease }}
                className="paper-label text-[#861b17]"
              >
                Portfolio / 2026
              </motion.p>

              <motion.h1
                initial={reveal}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.72, delay: 0.06, ease }}
                className="display-type mt-6 max-w-4xl text-[clamp(3.55rem,8.1vw,8.25rem)] leading-[0.8] text-[#151311]"
              >
                <span className="block">Hello, I&apos;m</span>
                <span className="block text-[#861b17]">Prajakta.</span>
              </motion.h1>

              <motion.div
                initial={shouldReduceMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.65, delay: 0.14, ease }}
                className="mt-8 h-px max-w-xl origin-left bg-[#151311]/25"
              />

              <motion.p
                initial={reveal}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.62, delay: 0.15, ease }}
                className="mt-7 max-w-xl text-[0.98rem] leading-8 text-[#151311]/70 sm:text-lg"
              >
                {profile.summary}
              </motion.p>

              <motion.div
                initial={reveal}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.62, delay: 0.22, ease }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 bg-[#861b17] px-5 py-3.5 text-xs font-black uppercase tracking-[0.12em] text-[#fbfaf7] transition-colors duration-300 hover:bg-[#151311]"
                >
                  Selected work
                  <ArrowDownRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                  />
                </a>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#151311]/30 px-5 py-3.5 text-xs font-black uppercase tracking-[0.12em] text-[#151311] transition-colors duration-300 hover:border-[#151311] hover:bg-[#151311] hover:text-[#fbfaf7]"
                >
                  Resume
                  <Download size={16} />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Prajakta's GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#151311]/25 text-[#151311] transition-colors duration-300 hover:border-[#861b17] hover:bg-[#861b17] hover:text-[#fbfaf7]"
                >
                  <GitBranch size={18} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Prajakta's LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#151311]/25 text-[#151311] transition-colors duration-300 hover:border-[#861b17] hover:bg-[#861b17] hover:text-[#fbfaf7]"
                >
                  <Link2 size={18} />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email Prajakta"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#151311]/25 text-[#151311] transition-colors duration-300 hover:border-[#861b17] hover:bg-[#861b17] hover:text-[#fbfaf7]"
                >
                  <Mail size={18} />
                </a>
              </motion.div>

              <motion.div
                initial={reveal}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.62, delay: 0.3, ease }}
                className="mt-11 grid max-w-2xl grid-cols-3 border-y border-[#151311]/18"
              >
                {metrics.map((metric, index) => (
                  <div
                    key={metric.label}
                    className={`py-4 ${index > 0 ? "border-l border-[#151311]/18 pl-4 sm:pl-6" : "pr-4 sm:pr-6"}`}
                  >
                    <p className="display-type text-3xl leading-none text-[#861b17] sm:text-4xl">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#151311]/57 sm:text-[0.62rem]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.28 }}
              transition={{ duration: 0.8, delay: 0.12, ease }}
              className="relative order-1 mx-auto w-full max-w-[460px] pb-8 lg:order-2 lg:pb-0"
            >
              <div className="hero-portrait-panel aspect-[0.77]">
                <div className="absolute inset-y-0 left-2 z-20 w-1.5 bg-[repeating-linear-gradient(to_bottom,#fbfaf7_0_0.6rem,transparent_0.6rem_1.25rem)] opacity-90" />
                <div className="absolute inset-y-0 right-2 z-20 w-1.5 bg-[repeating-linear-gradient(to_bottom,#fbfaf7_0_0.6rem,transparent_0.6rem_1.25rem)] opacity-90" />
                <div className="portrait-window">
                  <div className="portrait-grid" aria-hidden />
                  <Image
                    src="/image/portfoliohero.png"
                    alt="Prajakta Dhande"
                    fill
                    priority
                    sizes="(min-width: 1024px) 34vw, (min-width: 640px) 56vw, 86vw"
                    className="relative z-10 object-contain object-bottom grayscale contrast-110"
                  />
                </div>

                <p className="absolute left-6 top-6 z-30 text-[0.6rem] font-black uppercase tracking-[0.16em] text-[#fbfaf7]">
                  Frame 01 / Introduction
                </p>
                <p className="absolute bottom-5 left-6 z-30 text-xs font-bold uppercase tracking-[0.16em] text-[#fbfaf7]/80">
                  Full-stack web developer
                </p>
                <span className="display-type absolute bottom-4 right-5 z-30 text-4xl leading-none text-[#fbfaf7]">
                  01
                </span>
              </div>

              <div className="hero-note -bottom-1 left-4 w-[min(15rem,70%)] p-4 sm:left-7">
                <span className="tape-mark left-4 top-0" aria-hidden />
                <p className="mt-2 text-[0.58rem] font-black uppercase tracking-[0.14em] text-[#861b17]">
                  Currently available for
                </p>
                <p className="mt-1 text-sm font-bold leading-snug text-[#151311]">
                  thoughtful web and product work.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
