"use client";

import {
  Building2,
  Briefcase,
  TrendingUp,
  Code2,
  Cpu,
  Cloud,
  GraduationCap,
  Factory,
  ShoppingBag,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";
import { experiences } from "@/lib/data";
import { iconProps, sectionCardClassName, staggerContainer, staggerItem, viewportOnce } from "@/lib/ui";

const iconMap = {
  Building2,
  Briefcase,
  TrendingUp,
  Code2,
  Cpu,
  Cloud,
  GraduationCap,
  Factory,
  ShoppingBag,
  MapPin,
};

export default function ExperienceSection() {
  return (
    <motion.section
      variants={staggerContainer}
      initial={false}
      whileInView="show"
      viewport={viewportOnce}
      className={sectionCardClassName}
    >
      <h3 className="text-lg font-semibold text-[var(--foreground)]" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
        Experiencia
      </h3>
      <ul className="mt-4 space-y-4">
        {experiences.map((exp) => {
          const Icon = iconMap[exp.icon as keyof typeof iconMap] ?? Building2;
          const logo =
            "logos" in exp && Array.isArray(exp.logos) && exp.logos.length > 0
              ? exp.logos[0]
              : undefined;
          return (
            <motion.li
              key={exp.company}
              variants={staggerItem}
              className="group rounded-lg border border-[var(--border)] bg-[var(--background)]/50 p-4 transition-all duration-300 hover:border-[var(--accent)]/25"
            >
              <div className="flex gap-3" suppressHydrationWarning>
                {logo ? (
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-white p-1"
                    suppressHydrationWarning
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={logo}
                      alt={`Logo ${exp.company}`}
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                ) : (
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]"
                    suppressHydrationWarning
                  >
                    <Icon {...iconProps} className="h-5 w-5" />
                  </div>
                )}
                <div className="min-w-0 flex-1" suppressHydrationWarning>
                  <p className="font-semibold text-[var(--foreground)]">
                    {exp.role} · {exp.company}
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    {exp.location} · {exp.period}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex gap-2 text-sm text-[var(--foreground)]/90 leading-snug">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </motion.section>
  );
}
