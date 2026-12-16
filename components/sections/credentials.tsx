import { Award, BadgeCheck, GraduationCap } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { BLUR_FADE_DELAY } from "@/components/sections/constants";
import { SectionHeading } from "@/components/sections/section-heading";
import { DATA } from "@/data/resume";

/** Certifications, recognition and education: one section, three groups. */
export function Credentials() {
  return (
    <section id="credentials" aria-labelledby="credentials-heading" className="py-20 md:py-24">
      <SectionHeading id="credentials-heading" eyebrow="Credentials" title="Recognition, certifications & education" />

      <div className="space-y-14">
        <div>
          <h3 className="display-4 mb-5 text-foreground">Recognition</h3>
          <ul className="grid gap-4 md:grid-cols-3">
            {DATA.awards.map((a, i) => (
              <li key={a.title}>
                <BlurFade delay={BLUR_FADE_DELAY * (2 + i)} className="h-full">
                  <div className="card-hover h-full rounded-xl border border-border bg-card p-6">
                    <Award className="mb-4 h-7 w-7 text-signal" aria-hidden="true" />
                    <p className="font-mono text-sm font-medium text-signal">{a.year}</p>
                    <p className="mt-1 text-lg font-semibold leading-snug text-foreground">{a.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.detail}</p>
                  </div>
                </BlurFade>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="display-4 mb-5 text-foreground">Certifications</h3>
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <ul className="grid gap-x-8 gap-y-3 rounded-xl border border-border bg-card p-6 sm:grid-cols-2 lg:grid-cols-3">
              {DATA.certifications.map((c) => (
                <li key={c.name} className="flex items-start gap-3 text-foreground">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-interactive" aria-hidden="true" />
                  <span>{c.name}</span>
                </li>
              ))}
            </ul>
          </BlurFade>
        </div>

        <div>
          <h3 className="display-4 mb-5 text-foreground">Education</h3>
          <ul className="grid gap-4 md:grid-cols-2">
            {DATA.education.map((e, i) => (
              <li key={e.school}>
                <BlurFade delay={BLUR_FADE_DELAY * (4 + i)} className="h-full">
                  <div className="flex h-full items-start gap-4 rounded-xl border border-border bg-card p-6">
                    <GraduationCap className="mt-0.5 h-6 w-6 shrink-0 text-interactive" aria-hidden="true" />
                    <div className="flex-1">
                      <p className="font-semibold leading-snug text-foreground">{e.degree}</p>
                      <p className="mt-1 text-muted-foreground">{e.school}</p>
                    </div>
                    <p className="font-mono text-sm font-medium text-signal">{e.end}</p>
                  </div>
                </BlurFade>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
