"use client";

import { Code2, Database, Bot, Cloud } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { services } from "@/lib/data";
import { iconProps } from "@/lib/ui";

const iconMap = { Code2, Database, Bot, Cloud };

function FlipCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: string;
}) {
  const [flipped, setFlipped] = useState(false);
  const Icon = iconMap[icon as keyof typeof iconMap] ?? Code2;

  return (
    <motion.li
      className="h-[140px] [perspective:800px]"
      onHoverStart={() => setFlipped(true)}
      onHoverEnd={() => setFlipped(false)}
    >
      <motion.div
        className="relative h-full w-full rounded-xl border border-[var(--card-border)] bg-[var(--card)]/80 backdrop-blur-xl shadow-xl shadow-black/20 cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 flex flex-col justify-center p-4 rounded-xl border border-transparent bg-[var(--card)]/90"
          style={{ backfaceVisibility: "hidden" }}
          suppressHydrationWarning
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]" suppressHydrationWarning>
            <Icon {...iconProps} className="h-5 w-5" />
          </div>
          <p className="mt-2 font-semibold text-[var(--foreground)] text-sm">
            {title}
          </p>
          <p className="mt-0.5 text-xs text-[var(--muted)] line-clamp-2">
            {description}
          </p>
        </div>
        {/* Back */}
        <div
          className="absolute inset-0 flex flex-col justify-center items-center p-4 rounded-xl bg-[var(--accent)]/10 border border-[var(--accent)]/20"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          suppressHydrationWarning
        >
          <p className="text-xs font-medium text-[var(--accent)] uppercase tracking-wider" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
            Servicio
          </p>
          <p className="mt-1 text-sm font-semibold text-[var(--foreground)] text-center">
            {title}
          </p>
        </div>
      </motion.div>
    </motion.li>
  );
}

export default function ServicesWidget() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="rounded-xl border border-[var(--card-border)] bg-[var(--card)]/80 backdrop-blur-xl p-5 shadow-xl shadow-black/20"
    >
      <h3 className="text-base font-semibold text-[var(--foreground)]" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
        Servicios
      </h3>
      <ul className="mt-4 space-y-3">
        {services.map((svc) => (
          <FlipCard
            key={svc.title}
            title={svc.title}
            description={svc.description}
            icon={svc.icon}
          />
        ))}
      </ul>
    </motion.aside>
  );
}
