"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { GitBranch, Link2, Mail, Phone } from "lucide-react";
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

      // Email to you
      await emailjs.sendForm(
        "service_boq3wnz",
        "template_96x34yo",
        formRef.current,
        "itB-Q3s69DisZ8hDI"
      );

      // Auto reply to visitor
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
    {
      label: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    },
    {
      label: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      icon: Phone,
    },
    {
      label: profile.githubLabel,
      href: profile.github,
      icon: GitBranch,
    },
    {
      label: profile.linkedinLabel,
      href: profile.linkedin,
      icon: Link2,
    },
  ];

  return (
    <section id="contact" className="px-5 pb-24 pt-10">
      <div className="mx-auto max-w-[1300px] border-t border-white/14 pt-12">
        <div className="grid gap-10 bg-[#FAFAFA] p-8 text-[#171717] md:grid-cols-[1.05fr_0.95fr] md:p-12">
          {/* LEFT */}
          <div>
            <p className="mb-5 text-sm font-black uppercase text-[#E72F2F]">
              Contact
            </p>

            <h2 className="text-5xl font-black uppercase leading-none md:text-7xl">
              Let’s Work <br /> Together
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#171717]/65">
              Open to full-stack development projects, frontend work,
              portfolio websites and modern web application opportunities.
            </p>

            <div className="mt-8 grid gap-0 border-t border-[#171717]/10">
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target={
                      item.href.startsWith("http")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      item.href.startsWith("http")
                        ? "noreferrer"
                        : undefined
                    }
                    className="flex items-center gap-3 border-b border-[#171717]/10 py-4 text-sm font-bold text-[#171717]/72 transition hover:text-[#E72F2F]"
                  >
                    <Icon size={18} />
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>

          {/* RIGHT */}
          <form
  ref={formRef}
  onSubmit={sendEmail}
  className="space-y-5 md:pt-8"
>
  <div>
    <label className="mb-2 block text-xs font-black uppercase tracking-wider text-[#171717]/60">
      Your Name
    </label>
    <input
      name="user_name"
      placeholder="John Doe"
      required
      className="w-full rounded-2xl border border-[#171717]/10 bg-white px-5 py-4 text-sm outline-none transition-all duration-300 focus:border-[#E72F2F] focus:ring-4 focus:ring-[#E72F2F]/10"
    />
  </div>

  <div>
    <label className="mb-2 block text-xs font-black uppercase tracking-wider text-[#171717]/60">
      Email Address
    </label>
    <input
      name="user_email"
      type="email"
      placeholder="john@example.com"
      required
      className="w-full rounded-2xl border border-[#171717]/10 bg-white px-5 py-4 text-sm outline-none transition-all duration-300 focus:border-[#E72F2F] focus:ring-4 focus:ring-[#E72F2F]/10"
    />
  </div>

  <div>
    <label className="mb-2 block text-xs font-black uppercase tracking-wider text-[#171717]/60">
      Message
    </label>
    <textarea
      name="message"
      placeholder="Tell me about your project..."
      required
      className="min-h-[180px] w-full resize-none rounded-2xl border border-[#171717]/10 bg-white px-5 py-4 text-sm outline-none transition-all duration-300 focus:border-[#E72F2F] focus:ring-4 focus:ring-[#E72F2F]/10"
    />
  </div>

  <button
    type="submit"
    disabled={loading}
    className="group flex items-center justify-center rounded-full bg-[#E72F2F] px-8 py-4 text-sm font-black uppercase tracking-wide text-white transition-all duration-300 hover:scale-[1.02] hover:bg-[#171717] disabled:cursor-not-allowed disabled:opacity-70"
  >
    {loading ? "Sending..." : "Send Message"}
  </button>

  {success && (
    <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
      <p className="text-sm font-medium text-green-700">
        ✅ Thank you! Your message has been sent successfully.
      </p>
    </div>
  )}
</form>
        </div>
      </div>
    </section>
  );
}