export function BiomeDivider() {
  return (
    <div
      className="relative h-8 w-full overflow-hidden border-y-2 border-[var(--gf-border-frame)] bg-[#7A4B2A]"
      aria-hidden="true"
    >
      {/* Dirt pixel base */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #57331A 25%, transparent 25%), linear-gradient(90deg, transparent 55%, #96613B 55%, #96613B 75%, transparent 75%)",
          backgroundSize: "32px 12px",
          backgroundPosition: "0 16px, 16px 20px",
        }}
      />

      {/* Grass top edge */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-[#5DAE3B] shadow-[0_3px_0_#3F7E24]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #77D952 0 15%, #5DAE3B 15% 45%, #3F7E24 45% 58%, #5DAE3B 58% 85%, #77D952 85% 100%)",
          backgroundSize: "64px 8px",
        }}
      />
    </div>
  );
}
