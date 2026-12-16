import { Building2 } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { BLUR_FADE_DELAY } from "@/components/sections/constants";
import { Emph, SectionHeading } from "@/components/sections/section-heading";
import { RoleHighlights } from "@/components/sections/role-highlights";
import { DATA, type WorkEntry } from "@/data/resume";

/** Consecutive roles at one company render under one heading (a promotion reads as one story). */
function groupByCompany(work: readonly WorkEntry[]) {
  const groups: { company: string; url?: string; roles: WorkEntry[] }[] = [];
  for (const role of work) {
    const last = groups.at(-1);
    if (last && last.company === role.company) last.roles.push(role);
    else groups.push({ company: role.company, url: role.url, roles: [role] });
  }
  return groups;
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-20 md:py-24">
      <SectionHeading id="experience-heading" eyebrow="Experience" title="Where I've worked" />

      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <div className="mb-14 max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          {DATA.summary.split("\n\n").map((p, i) => (
            <p key={i}>
              <Emph text={p} />
            </p>
          ))}
        </div>
      </BlurFade>

      <ol className="relative space-y-8 md:border-l-2 md:border-border md:pl-10">
        {groupByCompany(DATA.work).map((group, gi) => {
          const current = group.roles.some((r) => r.end === "Present");
          return (
            <li key={group.company + gi} className="relative">
              {/* Timeline node. */}
              <span
                aria-hidden="true"
                className={`absolute top-7 -left-[49px] hidden h-4 w-4 rounded-full border-4 border-background md:block ${current ? "bg-brand-vivid" : "bg-border-strong"}`}
              />
              <BlurFade delay={BLUR_FADE_DELAY * (3 + gi)}>
                <article className="card-hover rounded-xl border border-border bg-card p-6 md:p-8">
                  <h3 className="mb-5 flex flex-wrap items-center gap-3 text-xl font-semibold text-interactive">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                    {group.url ? (
                      <a href={group.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        {group.company}
                      </a>
                    ) : (
                      group.company
                    )}
                    {current && (
                      <span className="rounded-sm bg-brand-vivid px-2 py-0.5 font-mono text-[0.7rem] font-medium uppercase tracking-wider text-on-brand">
                        Current
                      </span>
                    )}
                  </h3>

                  <div className="space-y-7">
                    {group.roles.map((role, ri) => (
                      <div key={role.id} className={ri > 0 ? "border-t border-dashed border-border pt-6" : undefined}>
                        <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                          <p className="display-4 text-foreground">
                            {role.title}
                            <span className="ml-3 text-sm font-normal text-muted-foreground">{role.location}</span>
                          </p>
                          <p className="shrink-0 font-mono text-sm text-muted-foreground">
                            {role.start} — {role.end}
                          </p>
                        </div>
                        {role.description && <p className="mb-4 text-muted-foreground">{role.description}</p>}
                        <RoleHighlights highlights={role.highlights} />
                      </div>
                    ))}
                  </div>
                </article>
              </BlurFade>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
