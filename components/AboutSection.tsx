"use client";
// Este archivo define el componente AboutSection, que muestra una sección "Acerca de" con animación y estilos personalizados en una UI moderna tipo dark luxury.
// Se usan varias librerías y convenciones del proyecto para el diseño y animaciones.

// Importaciones necesarias:
// - motion de framer-motion para animaciones.
// - about: texto centralizado proveniente de lib/data.ts.
// - iconProps, sectionCardClassName, viewportOnce: presets de estilos y opciones de UI personalizados del proyecto.
// - User de lucide-react: iconografía con strokeWidth={1.5} según guía visual del proyecto.

import { motion } from "framer-motion";
import { about } from "@/lib/data";
import { iconProps, sectionCardClassName, viewportOnce } from "@/lib/ui";
import { User } from "lucide-react";

// Definición del componente funcional AboutSection
export default function AboutSection() {
  return (
    // Sección animada con framer-motion, inicia sin animación, aparece con opacidad y transición deslizante en el viewport, usando los estilos de card de sección.
    <motion.section
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.4 }}
      className={sectionCardClassName}
    >
      {/* Header de la card con ícono User y título estilizado Plus Jakarta Sans. Disposición flex alineada. */}
      <div className="flex items-center gap-2">
        <User {...iconProps} className="h-5 w-5 text-[var(--accent)]" />
        <h3
          className="text-lg font-semibold text-[var(--foreground)]"
          style={{ fontFamily: "var(--font-plus-jakarta)" }}
        >
          Acerca de
        </h3>
      </div>
      {/* Párrafo con el texto centralizado "about", con JetBrains Mono, tono foreground al 90%. Separación superior. */}
      <p
        className="mt-3 text-sm leading-relaxed text-[var(--foreground)]/90"
        style={{ fontFamily: "var(--font-jetbrains-mono)" }}
      >
        {about}
      </p>
    </motion.section>
  );
}
