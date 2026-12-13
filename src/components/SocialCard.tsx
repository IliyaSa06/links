import { m, type Variants } from "motion/react";
import { ArrowUpLeft, Clock } from "lucide-react";
import type { SocialLink } from "../config/socialLinks";
import PlatformIcon from "./icons";

const accents: Record<SocialLink["id"], string> = {
  telegram: "38 165 228",
  eitaa: "249 115 22",
  instagram: "225 48 108",
};

export const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function SocialCard({ link }: { link: SocialLink }) {
  const active = link.url.trim().length > 0;
  const accent = accents[link.id];

  const body = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -end-10 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
        style={{ background: `rgb(${accent} / 0.35)` }}
      />
      <span
        className="relative flex size-14 shrink-0 items-center justify-center rounded-2xl border"
        style={{ color: `rgb(${accent})`, background: `rgb(${accent} / 0.12)`, borderColor: `rgb(${accent} / 0.35)` }}
      >
        <PlatformIcon id={link.id} className="size-7" />
      </span>

      <span className="relative min-w-0 flex-1">
        <span className="flex items-baseline gap-2">
          <span className="latin text-lg font-semibold text-white">{link.name}</span>
          <span className="latin truncate text-xs text-mute">{link.handle}</span>
        </span>
        <span className="mt-0.5 block text-sm text-mute">{link.descriptionFa}</span>
        <span className="latin mt-0.5 block text-right text-xs text-mute/70">{link.description}</span>
      </span>

      {active ? (
        <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-white/5 text-white transition group-hover:border-white/30 group-hover:bg-white/10">
          <ArrowUpLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      ) : (
        <span className="relative inline-flex shrink-0 items-center gap-1 rounded-full border border-line px-2.5 py-1 text-xs text-mute">
          <Clock className="size-3" aria-hidden="true" />
          به‌زودی
        </span>
      )}
    </>
  );

  const base =
    "group glass relative flex min-h-[5.5rem] items-center gap-4 overflow-hidden rounded-3xl p-4 sm:p-5";

  if (!active) {
    // No URL configured → never render a link.
    return (
      <m.div variants={cardVariants} className={`${base} opacity-70`} aria-disabled="true">
        {body}
      </m.div>
    );
  }

  return (
    <m.a
      variants={cardVariants}
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${link.name} — ${link.descriptionFa} (باز شدن در تب جدید)`}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.975 }}
      className={`${base} transition-colors duration-300 hover:border-white/25 cursor-pointer`}
      style={{ ["--accent" as string]: accent }}
    >
      {body}
    </m.a>
  );
}
