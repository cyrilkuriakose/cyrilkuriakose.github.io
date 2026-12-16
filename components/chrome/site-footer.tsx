import { DATA } from "@/data/resume";

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 pt-8 pb-28 text-center lg:pb-8">
      <p className="font-mono text-xs text-muted-foreground">
        © {new Date().getFullYear()} {DATA.name} · {DATA.title}
      </p>
    </footer>
  );
}
