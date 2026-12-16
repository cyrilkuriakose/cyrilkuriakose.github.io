import BlurFade from "@/components/magicui/blur-fade";
import { BLUR_FADE_DELAY } from "@/components/sections/constants";
import { DATA } from "@/data/resume";

/** The four headline numbers, straight under the hero: evidence before detail. */
export function Impact() {
  return (
    <section id="impact" aria-label="Impact in numbers" className="pt-4 pb-8">
      <BlurFade delay={BLUR_FADE_DELAY * 7}>
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {DATA.metrics.map((m) => (
            <div
              key={m.id}
              className="flex flex-col-reverse rounded-r-lg border border-l-4 border-border border-l-brand-vivid bg-card px-5 py-4"
            >
              <dt className="mt-1.5 font-mono text-[0.7rem] font-medium uppercase leading-snug tracking-wider text-muted-foreground">
                {m.label}
              </dt>
              <dd className="text-3xl font-semibold tracking-tight text-display-accent md:text-4xl">{m.value}</dd>
            </div>
          ))}
        </dl>
      </BlurFade>
    </section>
  );
}
