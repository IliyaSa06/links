import { instagramPath, telegramPath } from "./brandPaths";
import { MessageCircle } from "lucide-react";
import type { SocialId } from "../config/socialLinks";

interface Props {
  id: SocialId;
  className?: string;
}

/**
 * Telegram & Instagram use their official glyph paths (simple-icons, tree-shaken).
 * Eitaa has no entry in public icon sets and its mark must not be redrawn here,
 * so a neutral messaging glyph is used until the official SVG is dropped in
 * (see README → "Replace the Eitaa icon").
 */
export default function PlatformIcon({ id, className }: Props) {
  const path = id === "telegram" ? telegramPath : id === "instagram" ? instagramPath : null;
  if (!path) return <MessageCircle className={className} strokeWidth={1.75} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false">
      <path d={path} />
    </svg>
  );
}
