"use client";

import { motion } from "framer-motion";
import { stackCards } from "./data";

export default function StackCards() {
  const cardGradients = [
    "linear-gradient(110deg, #E72F2F 0%, #7a1717 52%, #171717 100%)",
    "linear-gradient(110deg, #FAFAFA 0%, #E72F2F 48%, #171717 100%)",
    "linear-gradient(110deg, #2b2b2b 0%, #E72F2F 48%, #171717 100%)",
    "linear-gradient(110deg, #E72F2F 0%, #3a1111 44%, #171717 100%)",
  ];

  return (
    <section
      id="skills"
      className="relative overflow-visible bg-[#FAFAFA] px-5 py-24 text-[#171717] md:py-32"
    >
      <div className="mx-auto grid max-w-[1350px] gap-10 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <p className="mb-5 text-sm font-black uppercase text-[#E72F2F]">
            Skills
          </p>

          <h2 className="max-w-xl text-4xl font-black uppercase leading-[0.9] sm:text-5xl md:text-[70px]">
            What I Bring To Your Project
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#171717]/70">
            A clean mix of frontend design, backend development, API
            integration, responsive UI and practical problem-solving.
          </p>
        </div>

        <div className="space-y-6 lg:pb-[36vh]">
          {stackCards.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.55, delay: i * 0.04 }}
              className="relative min-h-[260px] overflow-hidden p-6 text-white shadow-[0_26px_80px_rgba(0,0,0,0.25)] sm:min-h-[320px] sm:p-8 lg:sticky"
              style={{
                top: `calc(6rem + ${i * 18}px)`,
                zIndex: i + 1,
                background: cardGradients[i],
                clipPath:
                  i % 2 === 0
                    ? "polygon(0 0, 100% 8%, 100% 100%, 0 92%)"
                    : "polygon(0 8%, 100% 0, 100% 92%, 0 100%)",
              }}
            >
              <div className="absolute bottom-0 left-5 select-none text-[150px] font-black leading-none tracking-tight text-white/15 sm:text-[230px] lg:text-[270px]">
                {i + 1}.
              </div>

              <div className="relative z-10 ml-auto flex min-h-[210px] max-w-xl flex-col justify-center sm:min-h-[260px]">
                <h3 className="text-3xl font-black uppercase leading-tight sm:text-5xl">
                  {item.title}
                </h3>

                <p className="mt-6 text-base font-medium leading-relaxed text-white/82">
                  {item.text}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-black uppercase text-white/82"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
