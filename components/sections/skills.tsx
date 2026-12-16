import BlurFade from "@/components/magicui/blur-fade";
import { BLUR_FADE_DELAY } from "@/components/sections/constants";
import { SectionHeading } from "@/components/sections/section-heading";
import { DATA } from "@/data/resume";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-20 md:py-24">
      <SectionHeading id="skills-heading" eyebrow="Skills" title="Competencies & tools" />

      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <h3 className="sr-only">Core competencies</h3>
        <ul className="mb-12 flex flex-wrap gap-2.5">
          {DATA.competencies.map((c) => (
            <li
              key={c}
              className="rounded-md border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground"
            >
              {c}
            </li>
          ))}
        </ul>
      </BlurFade>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DATA.skills.map((g, i) => (
          <BlurFade key={g.group} delay={BLUR_FADE_DELAY * (3 + i)}>
            <div className="h-full rounded-xl border border-border bg-card p-5">
              <h3 className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-signal">{g.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="rounded-sm bg-surface-muted px-2.5 py-1 text-sm text-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
