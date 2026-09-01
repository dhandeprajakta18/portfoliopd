"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, GitBranch, Link2, Mail, Phone, Send } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "./data";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const sendEmail = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formRef.current) return;

    try {
      setLoading(true);
      setSuccess(false);

      await emailjs.sendForm(
        "service_boq3wnz",
        "template_96x34yo",
        formRef.current,
        "itB-Q3s69DisZ8hDI"
      );

      await emailjs.sendForm(
        "service_boq3wnz",
        "template_nzqd08g",
        formRef.current,
        "itB-Q3s69DisZ8hDI"
      );

      setSuccess(true);
      formRef.current.reset();
    } catch (error) {
      console.error(error);
      alert("Failed to send message. Please try again or email me directly.");
    } finally {
      setLoading(false);
    }
  };

  const contactLinks = [
    { label: profile.email, href: `mailto:${profile.email}`, icon: Mail },
    {
      label: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      icon: Phone,
    },
    { label: "GitHub", href: profile.github, icon: GitBranch },
    { label: "LinkedIn", href: profile.linkedin, icon: Link2 },
  ];

  const reveal = shouldReduceMotion ? false : { opacity: 0, y: 24 };

  return (
    <section id="contact" className="relative z-10 isolate overflow-hidden bg-[#151311] py-16 text-[#fbfaf7] sm:py-24 lg:py-28">
      <div
        className="pointer-events-none absolute inset-y-0 left-[8%] w-[min(20vw,15rem)] border-x border-[#fbfaf7]/10 bg-[#861b17]/80"
        aria-hidden
      >
        <div className="absolute inset-y-4 left-3 w-1.5 bg-[repeating-linear-gradient(to_bottom,#fbfaf7_0_0.55rem,transparent_0.55rem_1.15rem)] opacity-80" />
        <div className="absolute inset-y-4 right-3 w-1.5 bg-[repeating-linear-gradient(to_bottom,#fbfaf7_0_0.55rem,transparent_0.55rem_1.15rem)] opacity-80" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(134,27,23,0.38),transparent_24rem)]" aria-hidden />

      <div className="section-shell">
        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[0.83fr_1.17fr] lg:gap-16">
          <motion.div
            initial={reveal}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.68, ease }}
            className="relative z-10"
          >
            <p className="paper-label text-[#fbfaf7]/72">Start a conversation</p>
            <h2 className="display-type mt-5 max-w-2xl text-[clamp(3.1rem,6vw,6.7rem)] leading-[0.81]">
              Let&apos;s make something worth remembering.
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-[#fbfaf7]/68">
              Have a website, product idea, or frontend opportunity in mind?
              I&apos;d love to hear the shape of it.
            </p>

            <div className="mt-10 border-y border-[#fbfaf7]/18">
              {contactLinks.map((item) => {
                const Icon = item.icon;
                const external = item.href.startsWith("http");

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 border-b border-[#fbfaf7]/18 py-4 text-sm font-semibold text-[#fbfaf7]/78 transition-colors duration-300 last:border-b-0 hover:text-[#fbfaf7]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon size={18} className="shrink-0 text-[#fbfaf7]/72" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            ref={formRef}
            onSubmit={sendEmail}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, delay: 0.08, ease }}
            className="film-panel p-6 text-[#151311] sm:p-8 lg:p-10"
          >
            <div className="relative z-10">
              <div className="flex items-start justify-between gap-5 border-b border-[#151311]/18 pb-6">
                <div>
                  <p className="paper-label text-[#861b17]">Project enquiry</p>
                  <h3 className="display-type mt-3 text-3xl leading-none">Tell me what&apos;s on your mind.</h3>
                </div>
                <span className="display-type text-4xl leading-none text-[#861b17]/28">07</span>
              </div>

              <div className="mt-7 grid gap-5">
                <label className="block">
                  <span className="mb-2 block text-[0.62rem] font-black uppercase tracking-[0.16em] text-[#151311]/60">
                    Your name
                  </span>
                  <input
                    name="user_name"
                    placeholder="John Doe"
                    required
                    className="w-full border-b border-[#151311]/28 bg-transparent px-0 py-3 text-base outline-none transition-colors placeholder:text-[#151311]/38 focus:border-[#861b17]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-[0.62rem] font-black uppercase tracking-[0.16em] text-[#151311]/60">
                    Email address
                  </span>
                  <input
                    name="user_email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    className="w-full border-b border-[#151311]/28 bg-transparent px-0 py-3 text-base outline-none transition-colors placeholder:text-[#151311]/38 focus:border-[#861b17]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-[0.62rem] font-black uppercase tracking-[0.16em] text-[#151311]/60">
                    Your message
                  </span>
                  <textarea
                    name="message"
                    placeholder="Tell me about your project, team, or idea..."
                    required
                    className="min-h-40 w-full resize-y border border-[#151311]/20 bg-[#efede8] p-4 text-base outline-none transition-colors placeholder:text-[#151311]/38 focus:border-[#861b17]"
                  />
                </label>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 bg-[#861b17] px-6 py-4 text-xs font-black uppercase tracking-[0.12em] text-[#fbfaf7] transition-colors duration-300 hover:bg-[#151311] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? "Sending..." : "Send your message"}
                  <Send size={16} />
                </button>
                <p className="text-xs leading-5 text-[#151311]/54">I&apos;ll get back to you as soon as I can.</p>
              </div>

              {success && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-5 border border-[#861b17]/20 bg-[#f5e9e7] p-4 text-sm font-medium text-[#861b17]"
                >
                  Thank you — your message has been sent successfully.
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
