import { Mail, Phone } from "lucide-react";
import { Icons } from "@/components/icons";
import { DATA } from "@/data/resume";
import { CONTACT } from "@/lib/contact";

export type RailLink = {
  name: string;
  href: string;
  external: boolean;
  icon: React.ReactNode;
};

/** The links shown in the desktop rail and the mobile dock, in order. */
export function railLinks(iconClass = "h-5 w-5"): RailLink[] {
  return [
    { name: "Email", href: CONTACT.mailto, external: false, icon: <Mail className={iconClass} aria-hidden="true" /> },
    { name: "WhatsApp", href: CONTACT.whatsapp, external: true, icon: <Icons.whatsapp className={iconClass} /> },
    { name: `Call ${DATA.contact.telDisplay}`, href: CONTACT.tel, external: false, icon: <Phone className={iconClass} aria-hidden="true" /> },
    ...DATA.contact.social.map((s) => ({
      name: s.name,
      href: s.url,
      external: true,
      icon: Icons[s.icon]({ className: iconClass }),
    })),
  ];
}
