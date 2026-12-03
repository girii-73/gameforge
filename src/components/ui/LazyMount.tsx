"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function LazyMount({
  children,
  minHeightClass = "min-h-[260px]",
}: {
  children: ReactNode;
  minHeightClass?: string;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    const el = hostRef.current;
    if (!el) return;

    const onWakeAll = () => setReady(true);
    window.addEventListener("gf-mount-all", onWakeAll);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "550px 0px" }
    );

    observer.observe(el);
    return () => {
      window.removeEventListener("gf-mount-all", onWakeAll);
      observer.disconnect();
    };
  }, [ready]);

  if (ready) {
    return <>{children}</>;
  }

  return <div ref={hostRef} className={minHeightClass} aria-hidden="true" />;
}
