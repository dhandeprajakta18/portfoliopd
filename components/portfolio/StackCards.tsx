"use client";

import { motion } from "framer-motion";
import { Code2, Database, GitBranch, Sparkles } from "lucide-react";
import { stackCards } from "./data";

const cardStyles = [
  {
    gradient:
      "linear-gradient(135deg, #ff4d4d 0%, #b42335 46%, #2a0f14 100%)",
    glow: "bg-[#ff4d4d]/35",
    icon: Code2,
  },
  {
    gradient:
      "linear-gradient(135deg, #3b0b12 0%, #e11d48 48%, #16070a 100%)",
    glow: "bg-[#e11d48]/34",
    icon: Database,
  },
  {
    gradient:
      "linear-gradient(135deg, #f04444 0%, #8f1d2b 52%, #27080e 100%)",
    glow: "bg-[#f04444]/34",
    icon: GitBranch,
  },
  {
    gradient:
      "linear-gradient(135deg, #65111d 0%, #fb7185 48%, #2a0f14 100%)",
    glow: "bg-[#fb7185]/32",
    icon: Sparkles,
  },
];

export default function StackCards() {
  return (
    <section
      id="skills"
      className="relative z-10 overflow-visible bg-[#f7f3ec] py-20 text-[#111318] md:py-28"
    >
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <h2 className="max-w-xl text-[clamp(2.7rem,7vw,6.8rem)] font-black uppercase leading-[0.88]">
              What I bring to your project.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#111318]/68">
              A layered skill set across frontend craft, backend integration,
              database flows, tooling, debugging and responsive product
              delivery.
            </p>
          </div>

          <div className="space-y-6 lg:pb-[28vh]">
            {stackCards.map((item, index) => {
              const style = cardStyles[index % cardStyles.length];
              const Icon = style.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? 90 : -90,
                    y: 24,
                    rotate: index % 2 ? 1.4 : -1.4,
                  }}
                  whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                  viewport={{ once: true, amount: 0.28 }}
                  transition={{
                    type: "spring",
                    stiffness: 78,
                    damping: 18,
                    mass: 0.9,
                    delay: index * 0.08,
                  }}
                  whileHover={{ y: -10, scale: 1.01 }}
                  className="group relative min-h-[310px] overflow-hidden p-6 text-white shadow-[0_28px_90px_rgba(17,19,24,0.28)] sm:min-h-[360px] sm:p-8 lg:sticky"
                  style={{
                    top: `calc(6rem + ${index * 18}px)`,
                    zIndex: index + 1,
                    background: style.gradient,
                    clipPath:
                      index % 2 === 0
                        ? "polygon(0 0, 100% 7%, 96% 100%, 0 93%)"
                        : "polygon(4% 0, 100% 0, 100% 93%, 0 100%)",
                  }}
                >
                  <div
                    aria-hidden
                    className={`absolute -right-16 -top-16 h-52 w-52 rounded-full ${style.glow} blur-3xl transition group-hover:scale-125`}
                  />
                  <motion.div
                    aria-hidden
                    className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/18 to-transparent"
                    animate={{ x: ["0%", "330%"] }}
                    transition={{
                      duration: 5.5,
                      repeat: Infinity,
                      repeatDelay: 1.2,
                      ease: "easeInOut",
                    }}
                    style={{ transform: "skewX(-18deg)" }}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-18"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)",
                      backgroundSize: "34px 34px",
                    }}
                  />

                  <div className="relative z-10 flex min-h-[258px] flex-col justify-between sm:min-h-[296px]">
                    <div className="flex items-start justify-between gap-5">
                      <div className="inline-flex h-14 w-14 items-center justify-center border border-white/20 bg-white/12 backdrop-blur">
                        <Icon size={26} />
                      </div>
                      <span className="h-px flex-1 translate-y-7 bg-white/20" />
                    </div>

                    <div className="max-w-2xl">
                      <h3 className="text-3xl font-black uppercase leading-[0.95] sm:text-5xl">
                        {item.title}
                      </h3>
                      <p className="mt-5 text-base font-medium leading-8 text-white/78">
                        {item.text}
                      </p>
                      <div className="mt-7 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-white/22 bg-white/12 px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-white/82 backdrop-blur"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
