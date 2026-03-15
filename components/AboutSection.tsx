"use client";

import { motion } from "framer-motion";
import { about } from "@/lib/data";
import { iconProps, sectionCardClassName, viewportOnce } from "@/lib/ui";
import { User } from "lucide-react";

export default function AboutSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.4 }}
      className={sectionCardClassName}
    >
      <div className="flex items-center gap-2">
        <User {...iconProps} className="h-5 w-5 text-[var(--accent)]" />
        <h3 className="text-lg font-semibold text-[var(--foreground)]" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
          Acerca de
        </h3>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]/90" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
        {about}
      </p>
    </motion.section>
  );
}
