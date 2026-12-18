/**
 * Single source of truth for all social media links.
 * Edit ONLY this file to change URLs, descriptions or order.
 * A card with an empty `url` renders as a disabled, non-clickable card.
 */
export type SocialId = "telegram" | "eitaa" | "instagram";

export interface SocialLink {
  id: SocialId;
  name: string;
  /** Leave "" to disable the card (no link is rendered). */
  url: string;
  handle: string;
  description: string;
  descriptionFa: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: "telegram",
    name: "Telegram",
    url: "https://t.me/acm_nus",
    handle: "@acm_nus",
    description: "Join our Telegram community",
    descriptionFa: "اخبار، اطلاعیه‌ها و گفتگو با اعضای انجمن",
  },
  {
    id: "eitaa",
    name: "Eitaa",
    url: "https://eitaa.com/acm_nus",
    handle: "@acm_nus",
    description: "Follow us on Eitaa",
    descriptionFa: "کانال رسمی انجمن در پیام‌رسان ایتا",
  },
  {
    id: "instagram",
    name: "Instagram",
    url: "https://www.instagram.com/acm.nus?utm_source=qr&evlk=MThpazd6ZXVvamdiNw==",
    handle: "@acm_nus",
    description: "Follow our activities on Instagram",
    descriptionFa: "گزارش تصویری رویدادها و فعالیت‌ها",
  },
];
