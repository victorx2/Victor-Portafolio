"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, User, Mail, ChevronRight, MessageCircle } from "lucide-react";

// ─── Configuración de redes ──────────────────────────────────────────────────
const WA_NUMBER    = "584124578781";
const FB_USERNAME  = "VikProgramador";
const IG_USERNAME  = "vikprogramador";

// ─── Iconos SVG de cada red ──────────────────────────────────────────────────
const IconWA = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.116 1.522 5.85L.057 23.273a.75.75 0 0 0 .92.92l5.424-1.466A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.892 0-3.667-.524-5.18-1.435l-.372-.22-3.862 1.044 1.044-3.862-.22-.372A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

const IconFB = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white">
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
  </svg>
);

const IconIG = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

// ─── Tipos ────────────────────────────────────────────────────────────────────
type Network = "whatsapp" | "facebook" | "instagram" | null;

// Ángulos en grados estándar (0=derecha, 90=abajo, 180=izq, 270/-90=arriba)
// Botón está en esquina inferior derecha → abanico abre hacia arriba e izquierda
const networks = [
  {
    id: "whatsapp" as Network,
    label: "WhatsApp",
    bg: "bg-[#25D366]",
    shadow: "shadow-[#25D366]/40",
    angle: 270,   // recto hacia arriba
    distance: 80,
  },
  {
    id: "facebook" as Network,
    label: "Facebook",
    bg: "bg-[#1877F2]",
    shadow: "shadow-[#1877F2]/40",
    angle: 225,   // diagonal arriba-izquierda
    distance: 80,
  },
  {
    id: "instagram" as Network,
    label: "Instagram",
    bg: "bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#F77737]",
    shadow: "shadow-[#E1306C]/40",
    angle: 180,   // hacia la izquierda
    distance: 80,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function buildWaLink(name: string, email: string, message: string) {
  const text = [
    `Hola Víctor, te escribo desde tu portafolio web. 👋`,
    ``,
    `👤 Nombre: ${name}`,
    email ? `📧 Email: ${email}` : null,
    ``,
    `💬 Mensaje:`,
    message,
  ]
    .filter((l) => l !== null)
    .join("\n");
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

// ─── Componente principal ─────────────────────────────────────────────────────
export default function WhatsAppButton() {
  const [fanOpen,  setFanOpen]  = useState(false);
  const [active,   setActive]   = useState<Network>(null);   // red seleccionada
  const [sent,     setSent]     = useState(false);
  const [copied,   setCopied]   = useState(false);
  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [message,  setMessage]  = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  // Focus en el input al abrir formulario WA
  useEffect(() => {
    if (active === "whatsapp" && !sent) {
      setTimeout(() => nameRef.current?.focus(), 300);
    }
  }, [active, sent]);

  // Cerrar con Escape
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setFanOpen(false); setActive(null); }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  function handleNetworkClick(id: Network) {
    setFanOpen(false);
    setActive(id);
    setSent(false);
    setCopied(false);
  }

  function handleClose() {
    setActive(null);
    setFanOpen(false);
    setSent(false);
    setCopied(false);
    setName(""); setEmail(""); setMessage("");
  }

  async function handleSendWA() {
    if (!name.trim() || !message.trim()) return;
    const url = buildWaLink(name.trim(), email.trim(), message.trim());
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  async function handleSocialRedirect(url: string) {
    const msgText = [
      `Hola Víctor, te escribo desde tu portafolio web. 👋`,
      ``,
      `👤 Nombre: ${name || "(sin nombre)"}`,
      email ? `📧 Email: ${email}` : null,
      ``,
      `💬 Mensaje:`,
      message || "(sin mensaje)",
    ].filter((l) => l !== null).join("\n");

    await copyToClipboard(msgText);
    setCopied(true);
    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setSent(true);
    }, 1200);
  }

  const canSend = name.trim().length > 0 && message.trim().length > 0;

  // Posición de cada botón del abanico
  function getPos(angleDeg: number, dist: number) {
    const rad = (angleDeg * Math.PI) / 180;
    return { x: Math.cos(rad) * dist, y: Math.sin(rad) * dist };
  }

  const networkMeta: Record<string, { label: string; color: string; url: string; Icon: () => React.ReactElement }> = {
    whatsapp: { label: "WhatsApp",  color: "#25D366", url: "", Icon: IconWA },
    facebook: { label: "Facebook",  color: "#1877F2", url: `https://m.me/${FB_USERNAME}`, Icon: IconFB },
    instagram:{ label: "Instagram", color: "#E1306C", url: `https://ig.me/m/${IG_USERNAME}`, Icon: IconIG },
  };

  return (
    <>
      {/* ── Panel flotante de formulario ── */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-24 right-6 z-50 w-80 overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)]/95 backdrop-blur-xl shadow-2xl shadow-black/50"
          >
            {/* Header coloreado por red */}
            <div
              className="flex items-center justify-between border-b border-white/10 px-4 py-3"
              style={{ background: `${networkMeta[active!]?.color}22` }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full"
                  style={{ background: `${networkMeta[active!]?.color}33` }}
                >
                  {active && (() => { const I = networkMeta[active].Icon; return <I />; })()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--foreground)]">
                    Víctor Carrillo
                  </p>
                  <p className="text-[10px]" style={{ color: networkMeta[active!]?.color }}>
                    ● Disponible ahora
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-white/10"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Cuerpo */}
            <div className="p-4">
              {sent ? (
                /* ── Estado éxito ── */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-3 py-4 text-center"
                >
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-full"
                    style={{ background: `${networkMeta[active!]?.color}22` }}
                  >
                    {active && (() => { const I = networkMeta[active].Icon; return <I />; })()}
                  </div>
                  <p className="text-sm font-semibold text-[var(--foreground)]">
                    {active === "whatsapp"
                      ? "¡WhatsApp abierto! 🚀"
                      : `¡${networkMeta[active!]?.label} abierto! 🚀`}
                  </p>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    {active === "whatsapp"
                      ? "Solo presiona Enviar en WhatsApp."
                      : "El mensaje fue copiado. Pégalo en el chat con Ctrl+V."}
                  </p>
                  <button
                    onClick={() => { setSent(false); setCopied(false); setName(""); setEmail(""); setMessage(""); }}
                    className="mt-1 flex items-center gap-1 text-xs hover:underline"
                    style={{ color: networkMeta[active!]?.color }}
                  >
                    Enviar otro mensaje
                    <ChevronRight className="h-3 w-3" strokeWidth={2} />
                  </button>
                </motion.div>
              ) : (
                /* ── Formulario ── */
                <div className="space-y-3">
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    {active === "whatsapp"
                      ? "Completa el formulario y abriré WhatsApp con tu mensaje listo. ✍️"
                      : `Completa el formulario. El mensaje se copiará al portapapeles y se abrirá ${networkMeta[active!]?.label}. 📋`}
                  </p>

                  {/* Nombre */}
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" strokeWidth={1.5} />
                    <input
                      ref={nameRef}
                      type="text"
                      placeholder="Tu nombre *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)]/60 py-2 pl-8 pr-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition-colors focus:border-[var(--accent)]/60 focus:ring-1 focus:ring-[var(--accent)]/30"
                    />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" strokeWidth={1.5} />
                    <input
                      type="email"
                      placeholder="Tu email (opcional)"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)]/60 py-2 pl-8 pr-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition-colors focus:border-[var(--accent)]/60 focus:ring-1 focus:ring-[var(--accent)]/30"
                    />
                  </div>

                  {/* Mensaje */}
                  <textarea
                    placeholder="¿En qué puedo ayudarte? *"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--background)]/60 px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition-colors focus:border-[var(--accent)]/60 focus:ring-1 focus:ring-[var(--accent)]/30"
                  />

                  {/* Botón enviar */}
                  <motion.button
                    onClick={() => {
                      if (!canSend) return;
                      if (active === "whatsapp") handleSendWA();
                      else handleSocialRedirect(networkMeta[active!].url);
                    }}
                    disabled={!canSend}
                    whileHover={canSend ? { scale: 1.02 } : {}}
                    whileTap={canSend ? { scale: 0.98 } : {}}
                    style={canSend ? { background: networkMeta[active!]?.color } : {}}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white transition-all ${
                      canSend
                        ? "shadow-lg"
                        : "cursor-not-allowed bg-[var(--border)] text-[var(--muted)]"
                    }`}
                  >
                    {copied ? (
                      <>✅ Mensaje copiado — abriendo {networkMeta[active!]?.label}…</>
                    ) : (
                      <>
                        <Send className="h-4 w-4" strokeWidth={1.5} />
                        {active === "whatsapp" ? "Abrir WhatsApp" : `Copiar y abrir ${networkMeta[active!]?.label}`}
                      </>
                    )}
                  </motion.button>

                  <p className="text-center text-[10px] text-[var(--muted)]">* Campos obligatorios</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Botones del abanico + botón principal ── */}
      <div className="fixed bottom-6 right-6 z-50">

        {/* Botones del abanico */}
        {networks.map((net) => {
          const pos = getPos(net.angle, net.distance);
          return (
            <AnimatePresence key={net.id}>
              {fanOpen && (
                <motion.div
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                  animate={{ opacity: 1, x: pos.x, y: pos.y, scale: 1 }}
                  exit={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="absolute bottom-0 right-0"
                >
                  {/* Tooltip */}
                  <div className="group relative flex items-center justify-center">
                    <span className="absolute right-14 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--card)]/90 px-2.5 py-1 text-xs font-medium text-[var(--foreground)] opacity-0 backdrop-blur-md shadow-lg transition-opacity group-hover:opacity-100">
                      {net.label}
                    </span>
                    <motion.button
                      onClick={() => handleNetworkClick(net.id)}
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.92 }}
                      className={`flex h-12 w-12 items-center justify-center rounded-full ${net.bg} shadow-xl ${net.shadow} ring-2 ring-white/20`}
                    >
                      {net.id === "whatsapp"  && <IconWA />}
                      {net.id === "facebook"  && <IconFB />}
                      {net.id === "instagram" && <IconIG />}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          );
        })}

        {/* Botón principal */}
        <motion.button
          onClick={() => { setFanOpen((v) => !v); if (active) setActive(null); }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] shadow-xl shadow-[var(--accent)]/40 ring-2 ring-white/10 transition-shadow hover:shadow-[var(--accent)]/60"
          aria-label="Opciones de contacto"
        >
          {/* Pulso */}
          {!fanOpen && !active && (
            <span className="absolute inset-0 animate-ping rounded-full bg-[var(--accent)]/40" />
          )}

          <AnimatePresence mode="wait">
            {fanOpen || active ? (
              <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                <X className="h-6 w-6 text-white" strokeWidth={2} />
              </motion.span>
            ) : (
              <motion.span key="msg" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                <MessageCircle className="h-6 w-6 text-white" strokeWidth={1.5} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </>
  );
}
