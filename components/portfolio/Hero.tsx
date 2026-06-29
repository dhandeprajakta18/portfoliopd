"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  GitBranch,
  Link2,
  Mail,
} from "lucide-react";
import Image from "next/image";
import { profile } from "./data";

export default function Hero() {
  return (
    <section
      id="home"
      className="section-shell flex min-h-screen items-center pb-16 pt-28 sm:pt-32"
    >
      <div className="relative grid w-full gap-10 lg:grid-cols-[minmax(0,1.04fr)_minmax(360px,0.82fr)] lg:items-center">
        <motion.div
          aria-hidden
          initial={{ opacity: 0, rotate: -12, scale: 0.9 }}
          animate={{ opacity: 1, rotate: -8, scale: 1 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="absolute -left-10 top-10 hidden h-48 w-48 border border-white/14 lg:block"
          style={{ clipPath: "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)" }}
        />

        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="max-w-5xl text-[clamp(3.2rem,11vw,9.8rem)] font-black uppercase leading-[0.82] tracking-normal"
          >
            Designer
            <span className="block text-white/18">Minded</span>
            Developer
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 max-w-2xl text-base leading-8 text-white/68 sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-[#f04444] px-6 py-4 text-sm font-black uppercase text-white transition hover:-translate-y-1 hover:bg-white hover:text-[#111318]"
            >
              View Work
              <ArrowDownRight
                size={18}
                className="transition group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/18 px-6 py-4 text-sm font-black uppercase text-white transition hover:-translate-y-1 hover:border-[#f04444] hover:text-[#f04444]"
            >
              Resume
              <Download size={18} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 w-12 items-center justify-center border border-white/14 text-white transition hover:-translate-y-1 hover:border-[#f04444] hover:text-[#f04444]"
              aria-label="GitHub"
            >
              <GitBranch size={19} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 w-12 items-center justify-center border border-white/14 text-white transition hover:-translate-y-1 hover:border-[#f04444] hover:text-[#f04444]"
              aria-label="LinkedIn"
            >
              <Link2 size={19} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-12 w-12 items-center justify-center border border-white/14 text-white transition hover:-translate-y-1 hover:border-[#f04444] hover:text-[#f04444]"
              aria-label="Email"
            >
              <Mail size={19} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 46, rotate: 3 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: "easeOut" }}
          className="relative z-10 mx-auto flex min-h-[520px] w-full max-w-[560px] items-end justify-center sm:min-h-[700px]"
        >
          {/* <div
            className="absolute bottom-8 left-1/2 h-[72%] w-[86%] -translate-x-1/2 rounded-[50%] bg-[#f04444]/24 blur-3xl"
            aria-hidden
          /> */}
          <motion.div
            aria-hidden
            animate={{ y: [0, -16, 0], rotate: [-7, -4, -7] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-4 top-16 h-28 w-28 border border-white/16 bg-white/[0.04] backdrop-blur"
            style={{ clipPath: "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)" }}
          />
          <motion.div
            aria-hidden
            animate={{ y: [0, 18, 0], rotate: [10, 14, 10] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-28 right-0 h-24 w-24 bg-[#f04444]"
            style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }}
          />
          {/* <div className="absolute bottom-10 h-[58%] w-[88%] bg-white/8 backdrop-blur-sm" /> */}
          {/* <div className="absolute bottom-3 h-20 w-[78%] rounded-[50%] bg-black/40 blur-2xl" /> */}

          <div className="relative h-[500px] w-full sm:h-[700px]">
            <Image
  src="/image/portfoliohero.png"
  alt="Prajakta Dhande"
  fill
  priority
  sizes="(min-width: 1024px) 42vw, 92vw"
  className="object-contain object-bottom"
/>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
