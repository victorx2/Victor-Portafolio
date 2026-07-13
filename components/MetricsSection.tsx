"use client";

import { TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { metrics } from "@/lib/data";
import { iconProps, sectionCardClassName, staggerContainer, staggerItem, viewportOnce } from "@/lib/ui";

export default function MetricsSection() {
  return (
    <motion.section
      variants={staggerContainer}
      initial={false}
      whileInView="show"
      viewport={viewportOnce}
      className={sectionCardClassName}
    >
      <div className="flex items-center gap-2">
        <TrendingUp {...iconProps} className="h-5 w-5 text-[var(--accent)]" />
        <h3
          className="text-lg font-semibold text-[var(--foreground)]"
          style={{ fontFamily: "var(--font-plus-jakarta)" }}
        >
          Transformaciones
        </h3>
      </div>
      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {metrics.map((metric) => (
          <motion.li
            key={`${metric.value}-${metric.label}`}
            variants={staggerItem}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)]/50 p-3 transition-colors hover:border-[var(--accent)]/25"
          >
            <p
              className="text-xl font-bold text-[var(--accent)]"
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
              {metric.value}
            </p>
            <p className="mt-0.5 text-sm font-medium text-[var(--foreground)]">{metric.label}</p>
            <p className="mt-0.5 text-xs text-[var(--muted)]">{metric.detail}</p>
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}
