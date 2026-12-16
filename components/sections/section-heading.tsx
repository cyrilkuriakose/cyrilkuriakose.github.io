import BlurFade from "@/components/magicui/blur-fade";

/** Eyebrow label + heading. `id` is the heading id the section's aria-labelledby points at. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  delay = 0,
}: {
  id: string;
  eyebrow: string;
  title: string;
  delay?: number;
}) {
  return (
    <BlurFade delay={delay}>
      <div className="mb-10 space-y-3">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="display-3 text-foreground">
          {title}
        </h2>
      </div>
    </BlurFade>
  );
}

/** `**bold**` -> emphasised spans. Text only; no HTML is ever interpreted. */
export function Emph({ text, className = "text-foreground font-semibold" }: { text: string; className?: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className={className}>
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
