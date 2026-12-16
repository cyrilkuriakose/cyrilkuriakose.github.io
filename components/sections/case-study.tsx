import { Clock, Siren, Wrench, SearchCheck } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { BLUR_FADE_DELAY } from "@/components/sections/constants";
import { SectionHeading } from "@/components/sections/section-heading";
import { DATA } from "@/data/resume";

/**
 * The one incident told in full, laid out like a post-incident report. It sits
 * on the deep navy panel in both themes (.on-panel re-declares every role so
 * text stays legible there).
 */
export function CaseStudy() {
  const cs = DATA.caseStudy;
  return (
    <section id="case-study" aria-labelledby="case-study-heading" className="py-20 md:py-24">
      <SectionHeading id="case-study-heading" eyebrow="Major incident highlight" title="A 32-hour outage, end to end" />

      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <article className="on-panel overflow-hidden rounded-2xl border border-border shadow-2xl shadow-[color-mix(in_srgb,var(--ink)_20%,transparent)]">
          <header className="flex flex-col gap-4 border-b border-border px-6 py-6 md:flex-row md:items-center md:justify-between md:px-10">
            <div className="space-y-2">
              <p className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-signal">
                <span className="signal-dot" aria-hidden="true" />
                Major incident · Resolved
              </p>
              <h3 className="text-2xl font-semibold tracking-tight text-foreground md:text-[1.7rem]">{cs.title}</h3>
            </div>
            <p className="flex shrink-0 items-center gap-2 rounded-lg border border-border px-4 py-2.5 font-mono text-sm text-foreground">
              <Clock className="h-4 w-4 text-signal" aria-hidden="true" />
              <span className="text-muted-foreground">Duration</span>
              <span className="font-semibold">{cs.duration}</span>
            </p>
          </header>

          <div className="grid gap-px bg-[var(--border)] md:grid-cols-3">
            <div className="bg-[var(--panel)] p-6 md:p-8">
              <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-signal">
                <Siren className="h-4 w-4" aria-hidden="true" /> Business impact
              </h4>
              <p className="leading-relaxed text-foreground">{cs.impact}</p>
            </div>
            <div className="bg-[var(--panel)] p-6 md:p-8">
              <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-signal">
                <SearchCheck className="h-4 w-4" aria-hidden="true" /> Root cause
              </h4>
              <ul className="signal-list space-y-2.5 leading-relaxed text-muted-foreground">
                {cs.rootCause.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="bg-[var(--panel)] p-6 md:p-8">
              <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-signal">
                <Wrench className="h-4 w-4" aria-hidden="true" /> Resolution
              </h4>
              <ul className="signal-list space-y-2.5 leading-relaxed text-muted-foreground">
                {cs.resolution.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </BlurFade>
    </section>
  );
}
