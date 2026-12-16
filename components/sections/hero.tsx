import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { BLUR_FADE_DELAY } from "@/components/sections/constants";
import { DATA } from "@/data/resume";
import { CONTACT } from "@/lib/contact";

/**
 * Layout width of the portrait at each breakpoint, so the browser picks the
 * right variant. images.unoptimized means nothing else will.
 */
const PORTRAIT_SIZES = "(min-width: 1280px) 400px, (min-width: 1024px) 360px, (min-width: 640px) 320px, 70vw";

export function Hero() {
  const current = DATA.work[0];
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 grid-pattern opacity-60 dark:opacity-40" aria-hidden="true" />

      <div className="mx-auto grid min-h-[100svh] max-w-6xl grid-cols-1 items-center gap-14 px-6 pt-20 pb-16 md:px-12 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-24">
        <div className="order-2 space-y-7 lg:order-1 lg:col-span-7">
          <BlurFade delay={BLUR_FADE_DELAY}>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-xs font-medium tracking-wide text-muted-foreground">
              <span className="signal-dot" aria-hidden="true" />
              {DATA.focus}
            </p>
          </BlurFade>

          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <h1 id="hero-heading" className="display-1 text-foreground">
              {DATA.name}
            </h1>
          </BlurFade>

          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <p className="display-2 text-display-accent">{DATA.tagline}</p>
          </BlurFade>

          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              I&apos;m a <span className="font-semibold text-foreground">{DATA.title}</span> at{" "}
              <span className="font-semibold text-foreground">{current.company}</span>, leading Major Incident,
              Problem, and Change Management for global infrastructure and business-critical applications.
            </p>
          </BlurFade>

          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <ul className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground" aria-label="At a glance">
              <li className="flex items-center gap-1.5 pr-2">
                <MapPin className="h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                <span>{DATA.location}</span>
              </li>
              {DATA.headline.split(" · ").map((fact) => (
                <li key={fact} className="rounded-sm bg-surface-muted px-2 py-1 font-semibold text-foreground">
                  {fact}
                </li>
              ))}
            </ul>
          </BlurFade>

          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <div className="flex flex-col items-start gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <Button asChild size="lg" className="h-12 px-7 font-medium shadow-lg shadow-primary/25">
                <Link href={CONTACT.mailto}>
                  <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                  Get in touch
                </Link>
              </Button>
              <div className="flex items-center gap-3">
                <Button asChild variant="outline" className="h-12 px-5 font-medium">
                  <Link href={DATA.resumeUrl} target="_blank" prefetch={false}>
                    <Icons.download className="mr-2 h-4 w-4" />
                    Download CV
                  </Link>
                </Button>
                <Button asChild variant="outline" size="icon" className="h-12 w-12">
                  <Link href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`Message ${DATA.name} on WhatsApp`} title="WhatsApp">
                    <Icons.whatsapp className="h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="icon" className="h-12 w-12">
                  <Link href={CONTACT.tel} aria-label={`Call ${DATA.name}`} title={`Call ${DATA.contact.telDisplay}`}>
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </Link>
                </Button>
                {DATA.contact.social.map((s) => (
                  <Button key={s.name} asChild variant="outline" size="icon" className="h-12 w-12">
                    <Link href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${DATA.name} on ${s.name}`} title={s.name}>
                      {Icons[s.icon]({ className: "h-5 w-5" })}
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          </BlurFade>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <figure className="viewfinder w-[min(70vw,320px)] sm:w-80 lg:w-[360px] xl:w-[400px]">
              <picture>
                <source type="image/webp" srcSet={DATA.avatar.srcSetWebp} sizes={PORTRAIT_SIZES} />
                {/* eslint-disable-next-line @next/next/no-img-element --
                    next/image with images.unoptimized emits one src and no srcset,
                    which would ship the 1280px file to every phone. */}
                <img
                  src={DATA.avatar.jpg}
                  srcSet={DATA.avatar.srcSetJpg}
                  sizes={PORTRAIT_SIZES}
                  width={DATA.avatar.width}
                  height={DATA.avatar.height}
                  alt={DATA.avatar.alt}
                  data-portrait
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="block h-auto w-full rounded-2xl border border-border object-cover shadow-2xl shadow-[color-mix(in_srgb,var(--ink)_25%,transparent)]"
                />
              </picture>
              <figcaption className="glass absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 font-mono text-xs font-medium text-foreground">
                <span className="signal-dot" aria-hidden="true" />
                ITIL 4 · Six Sigma Green Belt · AZ-900
              </figcaption>
            </figure>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
