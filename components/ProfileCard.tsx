"use client";

import {
  Phone,
  Mail,
  Github,
  Linkedin,
  ChevronRight,
  Instagram,
  Youtube,
  Facebook,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { profile, contact } from "@/lib/data";
import { iconProps } from "@/lib/ui";
import Link from "next/link";

export default function ProfileCard() {
  return (
    <motion.article
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)]/90 backdrop-blur-xl shadow-xl shadow-black/30"
    >
      <div className="h-24 bg-gradient-to-br from-[var(--accent)]/30 via-[var(--accent)]/10 to-transparent" />

      <div className="relative px-4 pb-4">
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

        <div className="mt-3 flex justify-center">
          <motion.a
            href={`tel:${contact.phone.replace(/\s/g, "")}`}
            className="btn-glow flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Phone {...iconProps} className="h-4 w-4" />
            Contactar
          </motion.a>
        </div>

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
