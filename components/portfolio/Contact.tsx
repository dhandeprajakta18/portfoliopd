"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, GitBranch, Link2, Mail, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "./data";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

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

  return (
    <section id="contact" className="relative z-10 overflow-hidden bg-[#171111] py-20 text-[#fffdf9] sm:py-28 lg:py-32">
      <div className="absolute -left-24 top-16 h-80 w-80 rounded-full border border-[#fffdf9]/12" aria-hidden />
      <div className="absolute bottom-[-8rem] right-[-5rem] h-96 w-96 rounded-full border border-[#861c21]" aria-hidden />
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.83fr_1.17fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 1, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.24 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            <p className="paper-label text-[#e7b43e]">Start a conversation</p>
            <h2 className="display-type mt-5 max-w-2xl text-[clamp(3.4rem,7vw,7.2rem)] leading-[0.81]">
              Let&apos;s make something worth remembering.
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-[#fffdf9]/68">
              Have a website, product idea, or frontend opportunity in mind?
              I&apos;d love to hear the shape of it.
            </p>

            <div className="mt-10 border-y border-[#fffdf9]/18">
              {contactLinks.map((item) => {
                const Icon = item.icon;
                const external = item.href.startsWith("http");

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 border-b border-[#fffdf9]/18 py-4 text-sm font-bold text-[#fffdf9]/78 transition last:border-b-0 hover:pl-2 hover:text-[#e7b43e]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon size={18} className="shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <ArrowUpRight size={17} className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            ref={formRef}
            onSubmit={sendEmail}
            initial={{ opacity: 1, y: 35, rotate: 1.2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.24 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="paper-card p-6 text-[#171111] sm:p-8 lg:p-10"
          >
            <div className="relative z-10">
              <div className="flex items-start justify-between gap-5 border-b border-[#171111]/18 pb-6">
                <div>
                  <p className="paper-label text-[#861c21]">Project enquiry</p>
                  <h3 className="display-type mt-3 text-3xl leading-none">Tell me what&apos;s on your mind.</h3>
                </div>
                <span className="display-type text-4xl leading-none text-[#861c21]/28">07</span>
              </div>

              <div className="mt-7 grid gap-5">
                <label className="block">
                  <span className="mb-2 block text-[0.64rem] font-black uppercase tracking-[0.16em] text-[#171111]/60">
                    Your name
                  </span>
                  <input
                    name="user_name"
                    placeholder="John Doe"
                    required
                    className="w-full border-b border-[#171111]/28 bg-transparent px-0 py-3 text-base outline-none transition placeholder:text-[#171111]/38 focus:border-[#861c21]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-[0.64rem] font-black uppercase tracking-[0.16em] text-[#171111]/60">
                    Email address
                  </span>
                  <input
                    name="user_email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    className="w-full border-b border-[#171111]/28 bg-transparent px-0 py-3 text-base outline-none transition placeholder:text-[#171111]/38 focus:border-[#861c21]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-[0.64rem] font-black uppercase tracking-[0.16em] text-[#171111]/60">
                    Your message
                  </span>
                  <textarea
                    name="message"
                    placeholder="Tell me about your project, team, or idea..."
                    required
                    className="min-h-40 w-full resize-y border border-[#171111]/20 bg-[#f5efe6] p-4 text-base outline-none transition placeholder:text-[#171111]/38 focus:border-[#861c21]"
                  />
                </label>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 bg-[#861c21] px-6 py-4 text-xs font-black uppercase tracking-[0.12em] text-[#fffdf9] transition hover:-translate-y-1 hover:bg-[#171111] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? "Sending..." : "Send your message"}
                  <Send size={16} />
                </button>
                <p className="text-xs leading-5 text-[#171111]/54">I&apos;ll get back to you as soon as I can.</p>
              </div>

              {success && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-5 border border-emerald-700/20 bg-emerald-50 p-4 text-sm font-medium text-emerald-800"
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
