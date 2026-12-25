import { contact, profile } from "@/lib/data";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
            {profile.brand}
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            {profile.name} · {profile.tagline}
          </p>
        </div>
        <p className="font-mono text-[11px] text-zinc-600">
          © {new Date().getFullYear()} ·{" "}
          <a href={contact.portfolio} className="hover:text-zinc-400">
            vikprogramador
          </a>
        </p>
      </div>
    </footer>
  );
}
