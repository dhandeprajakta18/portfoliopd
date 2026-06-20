"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { GitBranch, Link2, Mail, Phone, Send } from "lucide-react";
import { profile } from "./data";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formRef.current) return;

    try {
      setLoading(true);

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
      alert("Failed to send message.");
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
    { label: profile.githubLabel, href: profile.github, icon: GitBranch },
    { label: profile.linkedinLabel, href: profile.linkedin, icon: Link2 },
  ];

  return (
    <section id="contact" className="relative z-10 px-4 pb-24 pt-12 md:pb-32">
      <div className="section-shell overflow-hidden bg-[#f7f3ec] text-[#111318]">
        <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[520px] bg-[#111318] p-6 text-white md:p-10">
            <h2 className="text-[clamp(3rem,8vw,7rem)] font-black uppercase leading-[0.86]">
              Let&apos;s build something polished.
            </h2>
            <p className="mt-7 max-w-md text-base leading-8 text-white/62">
              Open to full-stack development projects, frontend work,
              portfolio websites and modern web application opportunities.
            </p>

            <div className="mt-10 grid gap-0 border-t border-white/12">
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center gap-3 border-b border-white/12 py-4 text-sm font-bold text-white/70 transition hover:text-[#f04444]"
                  >
                    <Icon size={18} />
                    <span className="min-w-0 break-words">{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <form
            ref={formRef}
            onSubmit={sendEmail}
            className="space-y-5 p-6 md:p-10"
          >
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.18em] text-[#111318]/58">
                Your Name
              </label>
              <input
                name="user_name"
                placeholder="John Doe"
                required
                className="w-full border border-[#111318]/14 bg-white px-5 py-4 text-sm outline-none transition focus:border-[#f04444] focus:ring-4 focus:ring-[#f04444]/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.18em] text-[#111318]/58">
                Email Address
              </label>
              <input
                name="user_email"
                type="email"
                placeholder="john@example.com"
                required
                className="w-full border border-[#111318]/14 bg-white px-5 py-4 text-sm outline-none transition focus:border-[#f04444] focus:ring-4 focus:ring-[#f04444]/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.18em] text-[#111318]/58">
                Message
              </label>
              <textarea
                name="message"
                placeholder="Tell me about your project..."
                required
                className="min-h-[190px] w-full resize-none border border-[#111318]/14 bg-white px-5 py-4 text-sm outline-none transition focus:border-[#f04444] focus:ring-4 focus:ring-[#f04444]/10"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 bg-[#f04444] px-8 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-1 hover:bg-[#111318] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {loading ? "Sending..." : "Send Message"}
              <Send size={17} />
            </button>

            {success && (
              <div className="border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-sm font-medium text-emerald-700">
                  Thank you. Your message has been sent successfully.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
