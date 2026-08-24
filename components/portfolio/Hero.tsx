"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  GitBranch,
  Link2,
  Mail,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { metrics, profile } from "./data";

const introEase = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-28"
    >
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.82fr)] lg:items-center lg:gap-10">
          <div className="relative order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 1, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: introEase }}
              className="paper-label text-[#861c21]"
            >
              Independent developer / Mumbai, India
            </motion.p>

            <motion.h1
              initial={{ opacity: 1, y: 38 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.84, delay: 0.08, ease: introEase }}
              className="display-type mt-5 max-w-4xl text-[clamp(3.8rem,9vw,8.7rem)] leading-[0.79] text-[#171111]"
            >
              <span className="block">Hello, I&apos;m</span>
              <span className="ml-[0.11em] block text-[#861c21]">Prajakta.</span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.22, ease: introEase }}
              className="mt-8 h-px max-w-xl origin-left bg-[#171111]/25"
            />

            <motion.p
              initial={{ opacity: 1, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: introEase }}
              className="mt-7 max-w-xl text-base leading-8 text-[#171111]/72 sm:text-lg"
            >
              {profile.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 1, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: introEase }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 bg-[#861c21] px-5 py-3.5 text-sm font-black uppercase tracking-[0.08em] text-[#fffdf9] transition hover:-translate-y-1 hover:bg-[#171111]"
              >
                See selected work
                <ArrowDownRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
                />
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#171111]/25 px-5 py-3.5 text-sm font-black uppercase tracking-[0.08em] text-[#171111] transition hover:-translate-y-1 hover:border-[#171111] hover:bg-[#fffdf9]"
              >
                Resume
                <Download size={17} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Prajakta's GitHub profile"
                className="inline-flex h-12 w-12 items-center justify-center border border-[#171111]/25 text-[#171111] transition hover:-translate-y-1 hover:border-[#861c21] hover:bg-[#861c21] hover:text-[#fffdf9]"
              >
                <GitBranch size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Prajakta's LinkedIn profile"
                className="inline-flex h-12 w-12 items-center justify-center border border-[#171111]/25 text-[#171111] transition hover:-translate-y-1 hover:border-[#861c21] hover:bg-[#861c21] hover:text-[#fffdf9]"
              >
                <Link2 size={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Prajakta"
                className="inline-flex h-12 w-12 items-center justify-center border border-[#171111]/25 text-[#171111] transition hover:-translate-y-1 hover:border-[#861c21] hover:bg-[#861c21] hover:text-[#fffdf9]"
              >
                <Mail size={18} />
              </a>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08, delayChildren: 0.46 } },
              }}
              className="mt-12 grid max-w-2xl grid-cols-3 border-y border-[#171111]/18"
            >
              {metrics.map((metric) => (
                <motion.div
                  key={metric.label}
                  variants={{
                    hidden: { opacity: 1, y: 14 },
                    show: { opacity: 1, y: 0 },
                  }}
                  className="py-4 pr-3 first:border-r first:border-[#171111]/18 first:pr-5 [&:nth-child(2)]:border-r [&:nth-child(2)]:border-[#171111]/18 [&:nth-child(2)]:px-5"
                >
                  <p className="display-type text-3xl leading-none text-[#861c21] sm:text-4xl">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-[0.61rem] font-bold uppercase tracking-[0.12em] text-[#171111]/57">
                    {metric.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 1, x: 36, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.95, delay: 0.18, ease: introEase }}
            className="relative order-1 mx-auto w-full max-w-[490px] lg:order-2"
          >
            <div className="hero-portrait-panel aspect-[0.78]">
              <div className="portrait-window">
                <div className="portrait-grid" aria-hidden />
                <Image
                  src="/image/portfoliohero.png"
                  alt="Prajakta Dhande"
                  fill
                  priority
                  sizes="(min-width: 1024px) 38vw, (min-width: 640px) 60vw, 90vw"
                  className="relative z-10 object-contain object-bottom contrast-110 grayscale"
                />
              </div>

              <div className="absolute left-6 top-6 z-20 flex items-center gap-2 text-[0.62rem] font-black uppercase tracking-[0.15em] text-[#fffdf9]">
                <Sparkles size={14} />
                Code, but make it considered
              </div>
              <p className="absolute bottom-5 left-6 z-20 text-xs font-bold uppercase tracking-[0.18em] text-[#fffdf9]/82">
                Full-stack web developer
              </p>
              <span className="absolute bottom-4 right-5 z-20 text-4xl font-black leading-none text-[#e7b43e]">
                01
              </span>
            </div>

            <motion.div
              animate={{ y: [0, -9, 0], rotate: [-4, -2, -4] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="hero-note -bottom-5 -left-3 w-40 p-3 sm:-left-8 sm:w-48 sm:p-4"
            >
              <span className="tape-mark -top-3 left-7" aria-hidden />
              <p className="relative text-[0.58rem] font-black uppercase tracking-[0.14em] text-[#861c21]">
                Available for
              </p>
              <p className="relative mt-1 text-sm font-black leading-tight text-[#171111] sm:text-base">
                thoughtful digital work
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0], rotate: [7, 5, 7] }}
              transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              className="absolute -right-3 top-1/4 hidden h-20 w-20 border border-[#171111]/20 bg-[#e7b43e] shadow-[6px_7px_0_#171111] sm:block"
              aria-hidden
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
