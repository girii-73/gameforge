import { eventContent } from "@/content/event";

export function UnityDownloadLinks({ className = "" }: { className?: string }) {
  const { buttonLabel, windowsUrl, altLinkLabel, altUrl } =
    eventContent.unityDownload;

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <a
        href={windowsUrl}
        className="pixel-btn pixel-btn-grass w-full sm:w-auto px-5 py-3 text-center text-sm"
      >
        {buttonLabel}
      </a>
      <a
        href={altUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-sans text-xs sm:text-sm text-[var(--gf-accent-cyan)] underline underline-offset-4 hover:text-[var(--gf-ink)] transition-colors"
      >
        {altLinkLabel}
      </a>
    </div>
  );
}
