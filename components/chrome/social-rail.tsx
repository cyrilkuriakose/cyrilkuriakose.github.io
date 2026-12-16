"use client";

import Link from "next/link";
import BlurFade from "@/components/magicui/blur-fade";
import { ThemeToggle } from "@/components/theme-toggle";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { BLUR_FADE_DELAY } from "@/components/sections/constants";
import { railLinks } from "@/components/chrome/contact-icons";

/** Fixed left rail (desktop): contact links and the theme toggle. */
export function SocialRail() {
  return (
    <nav
      aria-label="Contact links"
      className="fixed bottom-0 left-6 z-40 hidden flex-col items-center gap-5 after:h-24 after:w-px after:bg-border-strong/60 after:content-[''] lg:flex xl:left-10"
    >
      <BlurFade delay={BLUR_FADE_DELAY * 10} className="flex flex-col items-center gap-5">
        <TooltipProvider>
          {railLinks().map((l) => (
            <Tooltip key={l.name}>
              <TooltipTrigger asChild>
                <Link
                  href={l.href}
                  aria-label={l.name}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-muted-foreground transition-all duration-200 hover:-translate-y-1 hover:text-interactive"
                >
                  {l.icon}
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>{l.name}</p>
              </TooltipContent>
            </Tooltip>
          ))}
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="text-muted-foreground transition-all duration-200 hover:-translate-y-1 hover:text-interactive">
                <ThemeToggle />
              </div>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Toggle theme</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </BlurFade>
    </nav>
  );
}
