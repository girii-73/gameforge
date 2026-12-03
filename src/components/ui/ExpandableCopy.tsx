"use client";

import { useState } from "react";

export function ExpandableCopy({
  shortText,
  longText,
  expandLabel = "Read more",
  collapseLabel = "Show less",
  className = "text-base leading-relaxed text-[var(--gf-ink-muted)]",
}: {
  shortText: string;
  longText: string;
  expandLabel?: string;
  collapseLabel?: string;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      {/* Mobile shows concise shortText by default with an expand toggle */}
      <div className="md:hidden">
        <p className={className}>{expanded ? longText : shortText}</p>
        {shortText !== longText && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="mt-1 inline-flex min-h-[44px] items-center font-sub-pixel text-sm font-bold text-[var(--gf-accent-cyan)] underline underline-offset-4 cursor-pointer"
          >
            {expanded ? collapseLabel : expandLabel}
          </button>
        )}
      </div>

      {/* Tablet & desktop show full longText */}
      <p className={`hidden md:block ${className}`}>{longText}</p>
    </div>
  );
}
