"use client";

import { Handshake } from "lucide-react";
import { motion } from "framer-motion";
import { alliances } from "@/lib/data";
import { iconProps, sectionCardClassName, staggerContainer, staggerItem, viewportOnce } from "@/lib/ui";

export default function AlliancesSection() {
  return (
    <motion.section
      variants={staggerContainer}
      initial={false}
      whileInView="show"
      viewport={viewportOnce}
      className={sectionCardClassName}
    >
      <div className="flex items-center gap-2">
        <Handshake {...iconProps} className="h-5 w-5 text-[var(--accent)]" />
        <h3
          className="text-lg font-semibold text-[var(--foreground)]"
          style={{ fontFamily: "var(--font-plus-jakarta)" }}
        >
          Alianzas
        </h3>
      </div>
      <ul className="mt-4 space-y-3">
        {alliances.map((item) => (
          <motion.li
            key={item.name}
            variants={staggerItem}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)]/50 p-3 transition-colors hover:border-[var(--accent)]/25"
          >
            <div className="flex flex-wrap items-baseline gap-2">
              <p className="text-sm font-semibold text-[var(--foreground)]">{item.name}</p>
              <span className="text-[10px] font-medium uppercase tracking-wide text-[var(--accent)]">
                {item.role}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--muted)]">{item.detail}</p>
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}
