import { DATA } from "@/data/resume";

/** Every contact href in one place, so the hero, rails, dock and contact section agree. */
export const CONTACT = {
  mailto: `mailto:${DATA.contact.email}`,
  tel: `tel:${DATA.contact.tel}`,
  whatsapp: `https://wa.me/${DATA.contact.tel.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi ${DATA.name.split(" ")[0]}, I found your profile and would like to connect.`,
  )}`,
} as const;
