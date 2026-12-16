import { Hero } from "@/components/sections/hero";
import { Impact } from "@/components/sections/impact";
import { Experience } from "@/components/sections/experience";
import { CaseStudy } from "@/components/sections/case-study";
import { Skills } from "@/components/sections/skills";
import { Credentials } from "@/components/sections/credentials";
import { Contact } from "@/components/sections/contact";
import { EmailRail } from "@/components/chrome/email-rail";
import { MobileDock } from "@/components/chrome/mobile-dock";
import { SiteFooter } from "@/components/chrome/site-footer";
import { SocialRail } from "@/components/chrome/social-rail";

/**
 * Composition only. Order is "evidence before inventory": the headline numbers
 * and the roles that produced them come before skills and certificates, and the
 * one incident told in full sits between them.
 */
export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="relative min-h-screen">
      <header>
        <Hero />
      </header>

      <SocialRail />
      <EmailRail />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-12 lg:px-16">
        <Impact />
        <Experience />
        <CaseStudy />
        <Skills />
        <Credentials />
        <Contact />
      </div>

      <SiteFooter />
      <MobileDock />
    </main>
  );
}
