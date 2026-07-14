"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Building2,
  GraduationCap,
  Mail,
  Phone,
  Github,
  Linkedin,
  ExternalLink,
  Briefcase,
  Code2,
  Database,
  Bot,
  Cloud,
  TrendingUp,
  CheckCircle2,
  Calendar,
  ChevronRight,
  UserPlus,
  Eye,
  Wifi,
  WifiOff,
  Cpu,
  Instagram,
  Youtube,
  Facebook,
  Signal,
  Factory,
  ShoppingBag,
  Handshake,
} from "lucide-react";
import { useRealtime } from "@/hooks/useRealtime";
import { AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  profile,
  contact,
  experiences,
  education,
  skillCategories,
  services,
  about,
  availability,
  highlightSkills,
  alliances,
} from "@/lib/data";
import { iconProps } from "@/lib/ui";
import Navbar from "@/components/Navbar";

const iconMap: Record<string, React.ElementType> = {
  Code2,
  Database,
  Bot,
  Cloud,
  Building2,
  Briefcase,
  TrendingUp,
  Cpu,
  GraduationCap,
  Factory,
  ShoppingBag,
  MapPin,
};

export default function ProfilePage() {
  const { activeVisitors, totalFollowers, isConnected, hasFollowed, toggleFollow } =
    useRealtime();

  return (
    <div className="min-h-screen bg-[var(--background)] bg-grid-pattern">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 pb-20">

        {/* Botón volver */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft {...iconProps} className="h-4 w-4" />
            Volver al portafolio
          </Link>
        </motion.div>

        {/* ─── HERO CARD ─── */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)]/90 backdrop-blur-xl shadow-2xl shadow-black/40"
        >
          {/* Banner */}
          <div className="relative h-36 sm:h-48 bg-gradient-to-br from-[var(--accent)]/40 via-[var(--accent)]/10 to-transparent overflow-hidden">
            {/* Orbes decorativos */}
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--accent)]/20 blur-3xl" />
            <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-[var(--accent)]/10 blur-2xl" />
            {/* Grid pattern sutil */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg,transparent,transparent 24px,var(--accent) 24px,var(--accent) 25px),repeating-linear-gradient(90deg,transparent,transparent 24px,var(--accent) 24px,var(--accent) 25px)",
              }}
            />
            {/* Badge "Disponible" */}
            <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 backdrop-blur-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-xs font-medium text-emerald-400">{availability.status}</span>
            </div>
          </div>

          {/* Contenido header */}
          <div className="px-6 pb-6 sm:px-8">
            {/* Avatar */}
            <div className="-mt-14 flex items-end justify-between">
              <div className="relative">
                <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-[var(--card)] bg-[var(--background)] ring-2 ring-[var(--accent)]/40 shadow-lg shadow-[var(--accent)]/20">
                  {profile.avatar ? (
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                      priority
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-[var(--accent)]">
                      VC
                    </div>
                  )}
                </div>
                <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-[var(--card)] bg-emerald-400" />
              </div>

              {/* Botones de acción */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Seguir / Dejar de seguir */}
                <motion.button
                  onClick={toggleFollow}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  title={hasFollowed ? "Dejar de seguir" : "Seguir"}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                    hasFollowed
                      ? "border-[var(--accent)]/40 bg-[var(--accent)]/10 text-[var(--accent)] hover:border-red-400/40 hover:bg-red-400/10 hover:text-red-400"
                      : "border-[var(--accent)]/50 text-[var(--accent)] hover:bg-[var(--accent)]/10"
                  }`}
                >
                  <UserPlus className="h-4 w-4" strokeWidth={1.5} />
                  {hasFollowed ? "Siguiendo" : "Seguir"}
                </motion.button>

                {/* LinkedIn */}
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[var(--accent)]/30 transition-transform hover:scale-105 active:scale-95"
                >
                  <Linkedin className="h-4 w-4" strokeWidth={1.5} />
                  Ver en LinkedIn
                </a>
              </div>
            </div>

            {/* Nombre y título */}
            <div className="mt-4">
              <h1
                className="text-2xl font-bold text-[var(--foreground)] sm:text-3xl"
                style={{ fontFamily: "var(--font-plus-jakarta)" }}
              >
                {profile.name}
              </h1>
              <p className="mt-1 text-base font-medium text-[var(--accent)]">
                {profile.tagline}
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                {profile.title}
              </p>
            </div>

            {/* Meta info */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[var(--muted)]">
              <span className="flex items-center gap-1.5">
                <MapPin {...iconProps} className="h-4 w-4 text-[var(--accent)]" />
                {profile.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Building2 {...iconProps} className="h-4 w-4 text-[var(--accent)]" />
                {profile.company}
              </span>
              <span className="flex items-center gap-1.5">
                <GraduationCap {...iconProps} className="h-4 w-4 text-[var(--accent)]" />
                {profile.degree}
              </span>
              <span className="flex items-center gap-1.5">
                <Signal {...iconProps} className="h-4 w-4 text-emerald-400" />
                {profile.availability}
              </span>
            </div>

            {/* Stats row */}
            <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-[var(--border)] pt-4">
              {/* Seguidores LinkedIn (fijo) */}
              <div>
                <span className="text-lg font-bold text-[var(--accent)]">500+</span>
                <span className="ml-1 text-xs text-[var(--muted)]">Seguidores</span>
              </div>

              {/* Siguiendo — tiempo real */}
              <div className="flex items-baseline gap-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={totalFollowers}
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.25 }}
                    className="text-lg font-bold text-[var(--accent)]"
                  >
                    {totalFollowers}
                  </motion.span>
                </AnimatePresence>
                <span className="text-xs text-[var(--muted)]">Siguiendo</span>
                <UserPlus className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
              </div>

              {/* Visitas en vivo — tiempo real */}
              <div className="flex items-baseline gap-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeVisitors}
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.25 }}
                    className="text-lg font-bold text-emerald-400"
                  >
                    {activeVisitors}
                  </motion.span>
                </AnimatePresence>
                <span className="text-xs text-[var(--muted)]">En vivo</span>
                <Eye className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.5} />
              </div>

              <div>
                <span className="text-lg font-bold text-[var(--accent)]">{experiences.length}</span>
                <span className="ml-1 text-xs text-[var(--muted)]">Experiencias</span>
              </div>
              <div>
                <span className="text-lg font-bold text-[var(--accent)]">{education.length}</span>
                <span className="ml-1 text-xs text-[var(--muted)]">Títulos</span>
              </div>

              {/* Indicador WS */}
              <div className="ml-auto flex items-center gap-1.5">
                {isConnected ? (
                  <Wifi className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.5} />
                ) : (
                  <WifiOff className="h-3.5 w-3.5 text-[var(--muted)]" strokeWidth={1.5} />
                )}
                <span className="text-[10px] text-[var(--muted)]">
                  {isConnected ? "En tiempo real" : "Reconectando..."}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ─── GRID PRINCIPAL ─── */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">

          {/* ── COLUMNA IZQUIERDA ── */}
          <aside className="space-y-6 lg:col-span-4">

            {/* Contacto */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)]/90 backdrop-blur-xl p-5 shadow-lg shadow-black/20"
            >
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
                Contacto
              </h2>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-3 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Mail className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Phone className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Phone className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    WhatsApp
                    <ExternalLink className="ml-auto h-3 w-3 opacity-50" strokeWidth={1.5} />
                  </a>
                </li>
                <li>
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Github className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    GitHub
                    <ExternalLink className="ml-auto h-3 w-3 opacity-50" strokeWidth={1.5} />
                  </a>
                </li>
                <li>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Linkedin className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    LinkedIn
                    <ExternalLink className="ml-auto h-3 w-3 opacity-50" strokeWidth={1.5} />
                  </a>
                </li>
                <li>
                  <a
                    href={contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Instagram className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    Instagram
                    <ExternalLink className="ml-auto h-3 w-3 opacity-50" strokeWidth={1.5} />
                  </a>
                </li>
                <li>
                  <a
                    href={contact.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Youtube className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    YouTube
                    <ExternalLink className="ml-auto h-3 w-3 opacity-50" strokeWidth={1.5} />
                  </a>
                </li>
                <li>
                  <a
                    href={contact.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Facebook className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    Facebook
                    <ExternalLink className="ml-auto h-3 w-3 opacity-50" strokeWidth={1.5} />
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Skills rápido */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)]/90 backdrop-blur-xl p-5 shadow-lg shadow-black/20"
            >
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
                Habilidades
              </h2>
              <div className="space-y-4">
                {skillCategories.map((cat) => (
                  <div key={cat.name}>
                    <p className="mb-1.5 text-xs font-medium text-[var(--muted)]">{cat.name}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-[var(--accent)]/20 bg-[var(--accent)]/5 px-2 py-0.5 text-xs text-[var(--foreground)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Educación */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)]/90 backdrop-blur-xl p-5 shadow-lg shadow-black/20"
            >
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
                Educación
              </h2>
              <ul className="space-y-4">
                {education.map((edu) => (
                  <li
                    key={`${edu.institution}-${edu.degree}`}
                    className="flex gap-3"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                      <GraduationCap className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-[var(--foreground)]">{edu.degree}</p>
                      <p className="text-xs text-[var(--muted)]">{edu.institution}</p>
                      {edu.period && (
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-[var(--muted)]/70">
                          <Calendar className="h-3 w-3" strokeWidth={1.5} />
                          {edu.period}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Alianzas */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)]/90 backdrop-blur-xl p-5 shadow-lg shadow-black/20"
            >
              <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
                <Handshake className="h-4 w-4" strokeWidth={1.5} />
                Alianzas
              </h2>
              <ul className="space-y-3">
                {alliances.map((item) => (
                  <li key={item.name}>
                    <p className="text-sm font-medium text-[var(--foreground)]">{item.name}</p>
                    <p className="text-[10px] uppercase tracking-wide text-[var(--accent)]">{item.role}</p>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          </aside>

          {/* ── COLUMNA DERECHA ── */}
          <div className="space-y-6 lg:col-span-8">

            {/* Acerca de */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)]/90 backdrop-blur-xl p-6 shadow-lg shadow-black/20"
            >
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
                Acerca de
              </h2>
              <p className="text-sm leading-7 text-[var(--muted)]">{about}</p>

              {/* Aptitudes principales */}
              <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                {highlightSkills.map((skill) => (
                    <span
                      key={skill}
                      className="flex items-center gap-1 rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/8 px-3 py-1 text-xs font-medium text-[var(--foreground)]"
                    >
                      <CheckCircle2 className="h-3 w-3 text-[var(--accent)]" strokeWidth={1.5} />
                      {skill}
                    </span>
                  ))}
              </div>
            </motion.div>

            {/* Experiencia */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)]/90 backdrop-blur-xl p-6 shadow-lg shadow-black/20"
            >
              <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
                Experiencia
              </h2>
              <div className="space-y-0">
                {experiences.map((exp, i) => {
                  const Icon = iconMap[exp.icon] ?? Briefcase;
                  const logo =
                    "logos" in exp && Array.isArray(exp.logos) && exp.logos.length > 0
                      ? exp.logos[0]
                      : undefined;
                  const isLast = i === experiences.length - 1;
                  return (
                    <div key={exp.company} className="relative flex gap-4">
                      {/* Timeline line */}
                      {!isLast && (
                        <div className="absolute left-4 top-10 h-full w-px bg-gradient-to-b from-[var(--accent)]/30 to-transparent" />
                      )}
                      {/* Logo del sistema (uno solo) */}
                      {logo ? (
                        <div className="z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-white p-0.5 shadow-sm">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={logo}
                            alt={`Logo ${exp.company}`}
                            className="h-7 w-7 object-contain"
                          />
                        </div>
                      ) : (
                        <div className="z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent)]/30 bg-[var(--background)] text-[var(--accent)] shadow-sm">
                          <Icon className="h-4 w-4" strokeWidth={1.5} />
                        </div>
                      )}
                      {/* Contenido */}
                      <div className={`pb-8 ${isLast ? "pb-0" : ""}`}>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-[var(--foreground)]">{exp.role}</p>
                            <p className="text-sm text-[var(--accent)]">
                              {exp.company}
                              <span className="mx-1.5 text-[var(--muted)]">·</span>
                              <span className="text-[var(--muted)]">{exp.location}</span>
                            </p>
                          </div>
                          <span className="flex items-center gap-1 rounded-full bg-[var(--accent)]/10 px-2.5 py-0.5 text-xs text-[var(--accent)]">
                            <Calendar className="h-3 w-3" strokeWidth={1.5} />
                            {exp.period}
                          </span>
                        </div>
                        <ul className="mt-3 space-y-1.5">
                          {exp.points.map((point, j) => (
                            <li key={j} className="flex gap-2 text-sm leading-relaxed text-[var(--muted)]">
                              <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" strokeWidth={2} />
                              {point}
                            </li>
                          ))}
                        </ul>
                        {("demoUrl" in exp && exp.demoUrl) || ("repoUrl" in exp && exp.repoUrl) ? (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {"demoUrl" in exp && exp.demoUrl ? (
                              <a
                                href={exp.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-2.5 py-1 text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
                              >
                                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                                Demo
                              </a>
                            ) : null}
                            {"repoUrl" in exp && exp.repoUrl ? (
                              <a
                                href={exp.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                              >
                                <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
                                Código
                              </a>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Servicios */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)]/90 backdrop-blur-xl p-6 shadow-lg shadow-black/20"
            >
              <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
                Servicios
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {services.map((svc) => {
                  const Icon = iconMap[svc.icon] ?? Code2;
                  return (
                    <div
                      key={svc.title}
                      className="group flex gap-3 rounded-xl border border-[var(--card-border)] bg-[var(--background)]/60 p-4 transition-all hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)] transition-colors group-hover:bg-[var(--accent)]/20">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                      <div>
                        <p className="font-semibold text-[var(--foreground)]">{svc.title}</p>
                        <p className="mt-0.5 text-xs text-[var(--muted)]">{svc.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* CTA final */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="relative overflow-hidden rounded-xl border border-[var(--accent)]/30 bg-gradient-to-br from-[var(--accent)]/15 via-[var(--card)] to-[var(--card)] p-6 text-center shadow-lg shadow-black/20"
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[var(--accent)]/10 blur-2xl" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {availability.status}
              </p>
              <h3 className="mt-2 text-xl font-bold text-[var(--foreground)]">
                {availability.headline}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {availability.cta} {availability.format}. {availability.model}. Respuesta {availability.response}.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="btn-glow inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[var(--accent)]/30 transition-transform hover:scale-105 active:scale-95"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                  Enviar correo
                </a>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-5 py-2.5 text-sm font-semibold text-[var(--accent)] transition-all hover:bg-[var(--accent)]/20"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                  WhatsApp
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-5 py-2.5 text-sm font-semibold text-[var(--accent)] transition-all hover:bg-[var(--accent)]/20"
                >
                  <Linkedin className="h-4 w-4" strokeWidth={1.5} />
                  LinkedIn
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </main>
    </div>
  );
}
