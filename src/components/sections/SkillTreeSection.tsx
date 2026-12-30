import { PixelSkillIcon } from "@/components/pixel/PixelIcons";
import { ExpandableCopy } from "@/components/ui/ExpandableCopy";
import { eventContent, type SkillNode } from "@/content/event";

function SkillCardBody({ tile }: { tile: SkillNode }) {
  return (
    <div
      className={`flex h-full w-full flex-col justify-between p-5 sm:p-6 ${
        tile.locked
          ? "bg-[var(--gf-surface-elevated)]/90 border border-dashed border-[#FCDB05]/50"
          : "bg-[var(--gf-surface)]"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="pixel-slot grid h-12 w-12 shrink-0 place-items-center p-2">
            <PixelSkillIcon icon={tile.icon} className="w-8 h-8" />
          </div>
          <span
            className="border border-[#090C16] px-2 py-0.5 font-display-pixel text-[9px] text-[#090C16]"
            style={{ backgroundColor: tile.accentColor }}
          >
            {tile.badge}
          </span>
        </div>

        <h3 className="mt-4 font-sans text-xl sm:text-2xl font-bold text-[var(--gf-ink)]">
          {tile.title}
        </h3>

        <div className="mt-2">
          <ExpandableCopy
            shortText={tile.short}
            longText={tile.blurb}
            expandLabel={eventContent.worldInfo.expandLabel}
            collapseLabel={eventContent.worldInfo.collapseLabel}
            className="text-base leading-relaxed text-[var(--gf-ink-muted)]"
          />
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${tile.title} topics`}>
        {tile.tags.map((tag) => (
          <li
            key={tag}
            className="border border-[var(--gf-border-subtle)] bg-[var(--gf-bg)] px-2.5 py-0.5 font-sub-pixel text-xs text-[var(--gf-accent-cyan)]"
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SkillTreeSection() {
  return (
    <section
      id="skill-tree"
      className="relative bg-[var(--gf-bg)] px-4 py-14 sm:px-6 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#FCDB05] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.skillTree.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.skillTree.heading}
          </h2>
          <p className="mt-2 font-sans text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.skillTree.subheading}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {eventContent.skillTree.tiles.map((tile) => (
            <article
              key={tile.id}
              className="pixel-panel overflow-hidden transition-colors hover:border-[var(--gf-accent-grass)]"
            >
              <SkillCardBody tile={tile} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
