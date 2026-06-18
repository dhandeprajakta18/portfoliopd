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
  const statItems = [
    ["03", "Projects"],
    ["02", "Experience"],
    ["05", "Certificates"],
  ];

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen max-w-[1500px] items-center justify-center overflow-hidden px-4 pb-16 pt-28"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9 }}
        className="relative grid min-h-[78vh] w-full overflow-hidden bg-[#101010] px-5 py-8 shadow-[0_30px_120px_rgba(0,0,0,0.45)] md:px-10 lg:grid-cols-[1.05fr_0.95fr]"
      >
        {/* Grid Background */}
        <motion.div
          aria-hidden
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
          animate={{ backgroundPosition: ["0px 0px", "42px 42px"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />

        {/* Red Shape */}
        <motion.div
          aria-hidden
          className="absolute -right-24 top-0 h-full w-[48%] bg-[#E72F2F]"
          style={{
            clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0 100%)",
          }}
          initial={{ x: 120 }}
          animate={{ x: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: "easeOut" }}
        />

        {/* Name Background */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="pointer-events-none absolute left-1/2 top-[38%] w-full -translate-x-1/2 -translate-y-1/2 text-center text-[20vw] font-black uppercase leading-none text-white/5 sm:text-[16vw] lg:text-[180px]"
        >
          PRAJAKTA
        </motion.h1>

        {/* LEFT SIDE */}
        <div className="relative z-10 flex flex-col justify-between gap-12 lg:pr-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase text-white/70">
            <span className="rounded-full border border-white/15 px-4 py-2">
              Full-Stack Developer
            </span>

            <span className="rounded-full border border-white/15 px-4 py-2">
              Mumbai, India
            </span>
          </div>

          <div>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-4 text-sm font-black uppercase text-[#E72F2F]"
            >
              React • Next.js • JavaScript  • MongoDB
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-5xl font-black uppercase leading-[0.9] text-white sm:text-7xl lg:text-[100px]"
            >
              Building
              <br />
              Modern Web
              <br />
              Experiences
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-6 max-w-2xl text-base leading-8 text-white/70"
            >
              Full-Stack Web Developer experienced in building responsive web
              applications using React.js, Next.js, JavaScript, Spring Boot,
              and MongoDB. Passionate about creating scalable, user-friendly
              digital products.
            </motion.p>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#E72F2F] px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#171717]"
            >
              View Projects
              <ArrowDownRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:border-[#E72F2F]"
            >
              Resume
              <Download size={18} />
            </a>

            <a
              href="https://github.com/dhandeprajakta18"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white hover:border-[#E72F2F]"
            >
              <GitBranch size={18} />
            </a>

            <a
              href="https://linkedin.com/in/prajakta-dhande-167357320"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white hover:border-[#E72F2F]"
            >
              <Link2 size={18} />
            </a>

            <a
              href="mailto:dhandeprajakta123@gmail.com"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white hover:border-[#E72F2F]"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-1 text-sm">
            <h3 className="font-bold text-white">
              Prajakta Dhande
            </h3>

            <a
              href="mailto:dhandeprajakta123@gmail.com"
              className="text-white/60 hover:text-[#E72F2F]"
            >
              dhandeprajakta123@gmail.com
            </a>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative z-10 mt-12 flex items-end justify-center lg:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="relative w-full max-w-[430px] overflow-hidden bg-white"
          >
            <div className="absolute inset-x-0 top-0 z-10 h-16 bg-[#E72F2F]" />

            <div className="relative pt-12">
              <div className="relative h-[350px] sm:h-[520px]">
                <Image
                  src="/image/portfoliohero.png"
                  alt="Prajakta Dhande"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>

              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-2">
                {statItems.map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-full bg-[#101010]/85 px-4 py-3 text-center text-white backdrop-blur"
                  >
                    <p className="text-2xl font-black">{value}</p>

                    <p className="mt-1 text-[10px] font-bold uppercase text-white/60">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}