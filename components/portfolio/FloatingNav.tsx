"use client";

import { motion } from "framer-motion";
import { Home as HomeIcon, User, Layers3, Briefcase, Mail } from "lucide-react";

export default function FloatingNav() {
  const navItems = [
    { icon: HomeIcon, href: "#home", label: "Home" },
    { icon: User, href: "#about", label: "About" },
    { icon: Layers3, href: "#skills", label: "Skills" },
    { icon: Briefcase, href: "#projects", label: "Projects" },
    { icon: Mail, href: "#contact", label: "Contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed left-1/2 top-5 z-50 flex w-[92%] max-w-[520px] -translate-x-1/2 items-center justify-between rounded-full bg-[#FAFAFA] px-3 py-2 shadow-2xl"
    >
      {navItems.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.href}
            href={item.href}
            className="group relative flex h-12 w-14 items-center justify-center rounded-full sm:w-20"
            aria-label={item.label}
          >
            <span className="absolute inset-1 rounded-full bg-[#171717] transition group-hover:bg-[#E72F2F]" />
            <Icon size={20} className="relative z-10 text-[#FAFAFA]" />
          </a>
        );
      })}
    </motion.nav>
  );
}
