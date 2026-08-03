"use client";

import Link from "next/link";
import { Home, Briefcase, FolderGit2, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { iconPropsNav } from "@/lib/ui";

const navItems = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/#experiencia", label: "Experiencia", icon: Briefcase },
  { href: "/#proyectos", label: "Proyectos", icon: FolderGit2 },
  { href: "/#contacto", label: "Contacto", icon: Mail },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-xl shadow-lg shadow-black/20">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4" suppressHydrationWarning>
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold text-[var(--foreground)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/20 text-sm font-bold text-[var(--accent)] ring-1 ring-[var(--accent)]/30">
            VC
          </span>
          <span className="hidden sm:inline">Víctor Carrillo</span>
        </Link>
        <div className="flex items-center gap-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <motion.div
              key={href}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href={href}
                className="flex flex-col items-center gap-0.5 rounded-lg px-4 py-2 text-[var(--muted)] transition-colors hover:text-[var(--accent)] hover:bg-[var(--accent)]/5"
              >
                <Icon {...iconPropsNav} />
                <span className="text-xs">{label}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </nav>
  );
}
