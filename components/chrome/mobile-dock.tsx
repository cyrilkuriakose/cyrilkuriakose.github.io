"use client";

import Link from "next/link";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { ThemeToggle } from "@/components/theme-toggle";
import { railLinks } from "@/components/chrome/contact-icons";

/** Floating contact dock for phones and tablets (the rails take over at lg). */
export function MobileDock() {
  return (
    <nav aria-label="Contact links, mobile" className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 lg:hidden">
      <Dock className="glass border border-border">
        {railLinks().map((l) => (
          <DockIcon key={l.name}>
            <Link
              href={l.href}
              aria-label={l.name}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex h-full w-full items-center justify-center rounded-full text-foreground hover:bg-primary/15"
            >
              {l.icon}
            </Link>
          </DockIcon>
        ))}
        <DockIcon>
          <ThemeToggle />
        </DockIcon>
      </Dock>
    </nav>
  );
}
