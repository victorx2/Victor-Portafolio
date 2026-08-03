"use client";

import { Code2, Database, Bot, Cloud } from "lucide-react";
import { motion } from "framer-motion";
import { services } from "@/lib/data";
import { iconProps } from "@/lib/ui";

const iconMap = { Code2, Database, Bot, Cloud };

export default function ServicesWidget() {
  return (
    <motion.aside
      initial={false}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="rounded-xl border border-[var(--card-border)] bg-[var(--card)]/80 backdrop-blur-xl p-5 shadow-xl shadow-black/20"
    >
      <h3 className="text-base font-semibold text-[var(--foreground)]" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
        Servicios
      </h3>
      <ul className="mt-4 space-y-3">
        {services.map((svc) => {
          const Icon = iconMap[svc.icon as keyof typeof iconMap] ?? Code2;
          return (
            <li
              key={svc.title}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)]/90 p-4 transition-colors hover:border-[var(--accent)]/25"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                <Icon {...iconProps} className="h-5 w-5" />
              </div>
              <p className="mt-2 font-semibold text-[var(--foreground)] text-sm">
                {svc.title}
              </p>
              <p className="mt-0.5 text-xs text-[var(--muted)] line-clamp-2">
                {svc.description}
              </p>
            </li>
          );
        })}
      </ul>
    </motion.aside>
  );
}
