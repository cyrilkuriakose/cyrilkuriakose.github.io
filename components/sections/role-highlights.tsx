"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Emph } from "@/components/sections/section-heading";

/** Show this many bullets up front; the rest sit behind a disclosure. */
const VISIBLE = 5;

/**
 * A role's bullets. Long roles show the first few and disclose the rest, so the
 * timeline stays scannable. All bullets are in the server HTML (hidden ones use
 * the `hidden` attribute), so nothing depends on JavaScript to be indexable.
 */
export function RoleHighlights({ highlights }: { highlights: readonly string[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const extra = highlights.length - VISIBLE;

  return (
    <div>
      <ul className="signal-list space-y-2 text-[0.95rem] leading-relaxed text-muted-foreground">
        {highlights.slice(0, VISIBLE).map((h, i) => (
          <li key={i}>
            <Emph text={h} />
          </li>
        ))}
      </ul>
      {extra > 0 && (
        <>
          <ul id={panelId} hidden={!open} className="signal-list mt-2 space-y-2 text-[0.95rem] leading-relaxed text-muted-foreground">
            {highlights.slice(VISIBLE).map((h, i) => (
              <li key={i}>
                <Emph text={h} />
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="mt-4 inline-flex items-center gap-1.5 rounded-md font-mono text-sm font-medium text-interactive hover:underline"
          >
            {open ? "Show fewer" : `Show ${extra} more`}
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}
