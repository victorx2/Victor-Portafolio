/** Constantes compartidas para componentes UI — Dark Luxury */

export const iconProps = { strokeWidth: 1.5 as const };

export const iconPropsNav = { strokeWidth: 1.5 as const, className: "h-5 w-5" };

/** Clase para secciones tipo card con glass y hover glow */
export const sectionCardClassName =
  "rounded-xl border border-[var(--card-border)] bg-[var(--card)]/80 backdrop-blur-xl p-5 shadow-xl shadow-black/20 transition-all duration-300 hover:border-[var(--accent)]/35 hover:shadow-[0_0_24px_var(--accent-glow)]";

/** Props de viewport para animaciones once */
export const viewportOnce = { once: true as const, margin: "-50px" as const };

/** Variantes framer-motion para listas con stagger */
export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0 },
};
