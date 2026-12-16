import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { SectionHeading } from "@/components/sections/section-heading";
import { DATA } from "@/data/resume";
import { CONTACT } from "@/lib/contact";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 md:py-24">
      <SectionHeading id="contact-heading" eyebrow="Contact" title="Get in touch" />

      <BlurFade delay={0.08}>
        <div className="grid gap-8 rounded-2xl border border-border bg-card p-6 md:grid-cols-5 md:p-10">
          <div className="space-y-4 md:col-span-3">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Email is the best way to reach me. I&apos;m also on WhatsApp and happy to take a call.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild size="lg" className="h-12 px-7 font-medium shadow-lg shadow-primary/25">
                <Link href={CONTACT.mailto}>
                  <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                  Email me
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-12 px-5 font-medium">
                <Link href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                  <Icons.whatsapp className="mr-2 h-4 w-4" />
                  WhatsApp
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-12 px-5 font-medium">
                <Link href={DATA.resumeUrl} target="_blank" prefetch={false}>
                  <Icons.download className="mr-2 h-4 w-4" />
                  Download CV
                </Link>
              </Button>
            </div>
          </div>

          <dl className="space-y-4 border-border md:col-span-2 md:border-l md:pl-8">
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Email</dt>
              <dd>
                <a href={CONTACT.mailto} className="break-all font-medium text-interactive hover:underline">
                  {DATA.contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Phone</dt>
              <dd>
                <a href={CONTACT.tel} className="inline-flex items-center gap-2 font-medium text-interactive hover:underline">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {DATA.contact.telDisplay}
                </a>
              </dd>
            </div>
            {DATA.contact.social.map((s) => (
              <div key={s.name}>
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{s.name}</dt>
                <dd>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium text-interactive hover:underline">
                    {s.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Based in</dt>
              <dd className="font-medium text-foreground">{DATA.location}</dd>
            </div>
          </dl>
        </div>
      </BlurFade>
    </section>
  );
}
