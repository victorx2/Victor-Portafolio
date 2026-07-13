"use client";

import {
  Users,
  UserPlus,
  Eye,
  Phone,
  Mail,
  Github,
  Linkedin,
  ChevronRight,
  Wifi,
  WifiOff,
  Instagram,
  Youtube,
  Facebook,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { profile, contact } from "@/lib/data";
import { iconProps } from "@/lib/ui";
import Link from "next/link";
import { useRealtime } from "@/hooks/useRealtime";

export default function ProfileCard() {
  const { activeVisitors, totalFollowers, isConnected, hasFollowed, toggleFollow } =
    useRealtime();

  return (
    <motion.article
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)]/90 backdrop-blur-xl shadow-xl shadow-black/30"
    >
      <div className="h-24 bg-gradient-to-br from-[var(--accent)]/30 via-[var(--accent)]/10 to-transparent" />

      <div className="relative px-4 pb-4">
        {/* Avatar */}
        <div className="-mt-12 flex justify-center">
          <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[var(--card)] bg-[var(--background)] ring-2 ring-[var(--accent)]/30">
            {profile.avatar ? (
              <Image
                src={profile.avatar}
                alt={profile.name}
                fill
                sizes="80px"
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xl font-bold text-[var(--accent)]">
                VC
              </div>
            )}
          </div>
        </div>

        {/* Bloque clickeable → /profile */}
        <Link
          href="/profile"
          className="group mt-3 block rounded-lg p-2 transition-colors hover:bg-[var(--accent)]/5"
        >
          <div className="flex items-center justify-center gap-1.5">
            <h2
              className="text-center font-semibold text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]"
              style={{ fontFamily: "var(--font-plus-jakarta)" }}
            >
              {profile.name}
            </h2>
            <ChevronRight
              {...iconProps}
              className="h-3.5 w-3.5 shrink-0 text-[var(--muted)] opacity-0 transition-opacity group-hover:opacity-100"
            />
          </div>
          <p className="mt-1 text-center text-sm font-medium text-[var(--accent)]">
            {profile.tagline}
          </p>
          <p className="mt-1.5 text-center text-xs text-[var(--muted)] leading-snug">
            {profile.title}
          </p>
        </Link>

        {/* Botones: Contactar + Seguir */}
        <div className="mt-3 flex justify-center gap-2">
          <motion.a
            href={`tel:${contact.phone.replace(/\s/g, "")}`}
            className="btn-glow flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Phone {...iconProps} className="h-4 w-4" />
            Contactar
          </motion.a>

          <motion.button
            onClick={toggleFollow}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
              hasFollowed
                ? "border-[var(--accent)]/40 bg-[var(--accent)]/10 text-[var(--accent)] hover:border-red-400/40 hover:bg-red-400/10 hover:text-red-400"
                : "border-[var(--accent)]/50 text-[var(--accent)] hover:bg-[var(--accent)]/10"
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            title={hasFollowed ? "Dejar de seguir" : "Seguir"}
          >
            <UserPlus {...iconProps} className="h-4 w-4" />
            {hasFollowed ? "Siguiendo" : "Seguir"}
          </motion.button>
        </div>

        {/* Stats en tiempo real */}
        <ul className="mt-4 flex justify-between border-t border-[var(--border)] pt-3 text-center">
          {/* Seguidores (estático LinkedIn) */}
          <li className="flex-1">
            <span className="block text-xs text-[var(--muted)]">Seguidores</span>
            <span className="mt-0.5 flex items-center justify-center gap-1 text-sm font-semibold text-[var(--foreground)]">
              <Users {...iconProps} className="h-3.5 w-3.5" />
              500+
            </span>
          </li>

          {/* Siguiendo (tiempo real WebSocket) */}
          <li className="flex-1">
            <span className="block text-xs text-[var(--muted)]">Siguiendo</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={totalFollowers}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.25 }}
                className="mt-0.5 flex items-center justify-center gap-1 text-sm font-semibold text-[var(--foreground)]"
              >
                <UserPlus {...iconProps} className="h-3.5 w-3.5" />
                {totalFollowers}
              </motion.span>
            </AnimatePresence>
          </li>

          {/* Visitas activas (tiempo real WebSocket) */}
          <li className="flex-1">
            <span className="block text-xs text-[var(--muted)]">En vivo</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={activeVisitors}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.25 }}
                className="mt-0.5 flex items-center justify-center gap-1 text-sm font-semibold text-[var(--foreground)]"
              >
                <Eye {...iconProps} className="h-3.5 w-3.5" />
                {activeVisitors}
              </motion.span>
            </AnimatePresence>
          </li>
        </ul>

        {/* Indicador de conexión WS */}
        <div className="mt-2 flex items-center justify-center gap-1.5">
          {isConnected ? (
            <Wifi className="h-3 w-3 text-emerald-400" strokeWidth={1.5} />
          ) : (
            <WifiOff className="h-3 w-3 text-[var(--muted)]" strokeWidth={1.5} />
          )}
          <span className="text-[10px] text-[var(--muted)]">
            {isConnected ? "Conectado en tiempo real" : "Reconectando..."}
          </span>
        </div>

        {/* Links sociales */}
        <div className="mt-3 flex flex-wrap justify-center gap-3 border-t border-[var(--border)] pt-3">
          <Link
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <Linkedin {...iconProps} className="h-3.5 w-3.5" />
            LinkedIn
          </Link>
          <Link
            href={`mailto:${contact.email}`}
            className="flex items-center gap-1.5 text-xs text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <Mail {...iconProps} className="h-3.5 w-3.5" />
            Email
          </Link>
          <Link
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <Github {...iconProps} className="h-3.5 w-3.5" />
            GitHub
          </Link>
          <Link
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <Phone {...iconProps} className="h-3.5 w-3.5" />
            WhatsApp
          </Link>
          <Link
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <Instagram {...iconProps} className="h-3.5 w-3.5" />
            IG
          </Link>
          <Link
            href={contact.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <Youtube {...iconProps} className="h-3.5 w-3.5" />
            YT
          </Link>
          <Link
            href={contact.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <Facebook {...iconProps} className="h-3.5 w-3.5" />
            FB
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
