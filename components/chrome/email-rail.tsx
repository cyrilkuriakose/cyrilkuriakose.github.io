import Link from "next/link";
import BlurFade from "@/components/magicui/blur-fade";
import { BLUR_FADE_DELAY } from "@/components/sections/constants";
import { DATA } from "@/data/resume";
import { CONTACT } from "@/lib/contact";

/** Fixed right rail (desktop): the email address, set vertically. */
export function EmailRail() {
  return (
    <div className="fixed right-6 bottom-0 z-40 hidden flex-col items-center gap-6 after:h-24 after:w-px after:bg-border-strong/60 after:content-[''] lg:flex xl:right-10">
      <BlurFade delay={BLUR_FADE_DELAY * 12}>
        <Link
          href={CONTACT.mailto}
          className="font-mono text-xs tracking-widest text-muted-foreground transition-colors hover:text-interactive"
          style={{ writingMode: "vertical-rl" }}
        >
          {DATA.contact.email}
        </Link>
      </BlurFade>
    </div>
  );
}
