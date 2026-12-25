import type { CSSProperties } from "react";

interface IconProps {
  className?: string;
}

export function PixelGrassBlock({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`pixelated shrink-0 ${className}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="14" height="4" fill="#5DAE3B" />
      <rect x="2" y="1" width="4" height="1" fill="#77D952" />
      <rect x="1" y="5" width="3" height="2" fill="#5DAE3B" />
      <rect x="6" y="5" width="3" height="3" fill="#5DAE3B" />
      <rect x="11" y="5" width="4" height="2" fill="#5DAE3B" />
      <rect x="1" y="6" width="14" height="9" fill="#7A4B2A" />
      <rect x="1" y="5" width="3" height="2" fill="#5DAE3B" />
      <rect x="6" y="5" width="3" height="3" fill="#5DAE3B" />
      <rect x="11" y="5" width="4" height="2" fill="#5DAE3B" />
      <rect x="3" y="10" width="2" height="2" fill="#57331A" />
      <rect x="10" y="9" width="2" height="2" fill="#96613B" />
      <rect x="7" y="9" width="2" height="2" fill="#4AEDD9" />
      <rect x="0" y="0" width="16" height="1" fill="#090C16" />
      <rect x="0" y="15" width="16" height="1" fill="#090C16" />
      <rect x="0" y="1" width="1" height="14" fill="#090C16" />
      <rect x="15" y="1" width="1" height="14" fill="#090C16" />
    </svg>
  );
}

export function PixelPickaxeIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="4" y="2" width="8" height="2" fill="#4AEDD9" />
      <rect x="3" y="3" width="2" height="2" fill="#4AEDD9" />
      <rect x="11" y="3" width="2" height="2" fill="#1EA697" />
      <rect x="7" y="4" width="2" height="2" fill="#FCDB05" />
      <rect x="6" y="6" width="2" height="2" fill="#7A4B2A" />
      <rect x="5" y="8" width="2" height="2" fill="#7A4B2A" />
      <rect x="4" y="10" width="2" height="2" fill="#96613B" />
      <rect x="3" y="12" width="2" height="2" fill="#7A4B2A" />
    </svg>
  );
}

export function PixelAnvilIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2" y="3" width="12" height="3" fill="#F97316" />
      <rect x="3" y="4" width="10" height="1" fill="#FCDB05" />
      <rect x="5" y="6" width="6" height="3" fill="#8B8B8B" />
      <rect x="6" y="9" width="4" height="2" fill="#4B4E5C" />
      <rect x="3" y="11" width="10" height="3" fill="#8B8B8B" />
      <rect x="4" y="12" width="8" height="1" fill="#C4C8D4" />
    </svg>
  );
}

export function PixelRedstoneIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="6" y="2" width="4" height="4" fill="#C0392B" />
      <rect x="7" y="3" width="2" height="2" fill="#FCDB05" />
      <rect x="5" y="3" width="1" height="2" fill="#F97316" />
      <rect x="10" y="3" width="1" height="2" fill="#F97316" />
      <rect x="7" y="6" width="2" height="8" fill="#7A4B2A" />
      <rect x="5" y="12" width="6" height="2" fill="#4AEDD9" />
    </svg>
  );
}

export function PixelCompassIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="5" y="1" width="6" height="2" fill="#8B8B8B" />
      <rect x="5" y="13" width="6" height="2" fill="#8B8B8B" />
      <rect x="1" y="5" width="2" height="6" fill="#8B8B8B" />
      <rect x="13" y="5" width="2" height="6" fill="#8B8B8B" />
      <rect x="3" y="3" width="2" height="2" fill="#C4C8D4" />
      <rect x="11" y="3" width="2" height="2" fill="#C4C8D4" />
      <rect x="3" y="11" width="2" height="2" fill="#4B4E5C" />
      <rect x="11" y="11" width="2" height="2" fill="#4B4E5C" />
      <rect x="3" y="5" width="10" height="6" fill="#151B2E" />
      <rect x="5" y="3" width="6" height="10" fill="#151B2E" />
      <rect x="8" y="4" width="2" height="4" fill="#C0392B" />
      <rect x="6" y="8" width="2" height="4" fill="#4AEDD9" />
      <rect x="7" y="7" width="2" height="2" fill="#FCDB05" />
    </svg>
  );
}

export function PixelSkillIcon({
  icon,
  className = "w-8 h-8",
}: {
  icon: "pickaxe" | "anvil" | "redstone" | "compass";
  className?: string;
}) {
  switch (icon) {
    case "pickaxe":
      return <PixelPickaxeIcon className={className} />;
    case "anvil":
      return <PixelAnvilIcon className={className} />;
    case "redstone":
      return <PixelRedstoneIcon className={className} />;
    case "compass":
      return <PixelCompassIcon className={className} />;
  }
}

export function PixelChestIcon({
  accent,
  locked = false,
  className = "w-12 h-12",
}: {
  accent: "gold" | "diamond" | "grass";
  locked?: boolean;
  className?: string;
}) {
  const trim = accent === "gold" ? "#FCDB05" : accent === "diamond" ? "#4AEDD9" : "#5DAE3B";
  const lid = accent === "gold" ? "#8E572E" : accent === "diamond" ? "#2E466E" : "#3A5A32";
  const body = accent === "gold" ? "#7A4B2A" : accent === "diamond" ? "#213252" : "#2B4326";

  return (
    <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="1" y="2" width="14" height="12" fill="#090C16" />
      <rect x="2" y="3" width="12" height="4" fill={lid} />
      <rect x="2" y="7" width="12" height="1" fill={trim} />
      <rect x="2" y="8" width="12" height="5" fill={body} />
      <rect x="2" y="3" width="12" height="1" fill={trim} />
      {locked ? (
        <>
          <rect x="6" y="4" width="4" height="2" fill="#C4C8D4" />
          <rect x="7" y="5" width="2" height="1" fill="#090C16" />
          <rect x="5" y="6" width="6" height="5" fill="#090C16" />
          <rect x="6" y="7" width="4" height="3" fill={trim} />
          <rect x="7" y="8" width="2" height="1" fill="#090C16" />
        </>
      ) : (
        <rect x="7" y="6" width="2" height="4" fill="#FCDB05" />
      )}
    </svg>
  );
}

export function PixelVenueIcon({
  icon,
  className = "w-7 h-7",
}: {
  icon: "ticket" | "compass" | "laptop" | "bolt" | "apple" | "badge";
  className?: string;
}) {
  if (icon === "compass") {
    return <PixelCompassIcon className={className} />;
  }
  if (icon === "ticket") {
    return (
      <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
        <rect x="2" y="4" width="12" height="8" fill="#FCDB05" />
        <rect x="2" y="7" width="1" height="2" fill="#0E1220" />
        <rect x="13" y="7" width="1" height="2" fill="#0E1220" />
        <rect x="5" y="6" width="6" height="1" fill="#090C16" />
        <rect x="5" y="9" width="4" height="1" fill="#090C16" />
      </svg>
    );
  }
  if (icon === "laptop") {
    return (
      <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
        <rect x="3" y="3" width="10" height="7" fill="#8B8B8B" />
        <rect x="4" y="4" width="8" height="5" fill="#4AEDD9" />
        <rect x="1" y="10" width="14" height="3" fill="#4B4E5C" />
        <rect x="6" y="11" width="4" height="1" fill="#C4C8D4" />
      </svg>
    );
  }
  if (icon === "bolt") {
    return (
      <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
        <rect x="8" y="1" width="4" height="3" fill="#FCDB05" />
        <rect x="6" y="4" width="4" height="3" fill="#FCDB05" />
        <rect x="4" y="7" width="7" height="2" fill="#F97316" />
        <rect x="6" y="9" width="4" height="3" fill="#FCDB05" />
        <rect x="4" y="12" width="4" height="3" fill="#FCDB05" />
      </svg>
    );
  }
  if (icon === "badge") {
    return (
      <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
        <rect x="2" y="3" width="12" height="10" fill="#090C16" />
        <rect x="3" y="4" width="10" height="8" fill="#5DAE3B" />
        <rect x="5" y="5" width="3" height="3" fill="#FCDB05" />
        <rect x="9" y="6" width="3" height="1" fill="#090C16" />
        <rect x="9" y="8" width="3" height="1" fill="#090C16" />
        <rect x="5" y="10" width="6" height="1" fill="#090C16" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="7" y="2" width="2" height="2" fill="#7A4B2A" />
      <rect x="9" y="2" width="2" height="2" fill="#5DAE3B" />
      <rect x="4" y="4" width="8" height="9" fill="#C0392B" />
      <rect x="5" y="5" width="2" height="3" fill="#F97316" />
      <rect x="5" y="13" width="6" height="1" fill="#882319" />
    </svg>
  );
}

export function PixelSilhouettePortrait({ className = "w-full h-full" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`pixelated ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Locked resource person pixel silhouette"
    >
      <rect width="24" height="24" fill="#0E1220" />
      <rect x="1" y="1" width="2" height="2" fill="#1C243C" />
      <rect x="21" y="1" width="2" height="2" fill="#1C243C" />
      <rect x="1" y="21" width="2" height="2" fill="#1C243C" />
      <rect x="21" y="21" width="2" height="2" fill="#1C243C" />
      {/* Dark voxel silhouette */}
      <rect x="8" y="4" width="8" height="8" fill="#1C243C" />
      <rect x="9" y="5" width="6" height="6" fill="#263152" />
      <rect x="5" y="13" width="14" height="10" fill="#1C243C" />
      <rect x="6" y="14" width="12" height="9" fill="#263152" />
      {/* Cyan rim glint */}
      <rect x="8" y="4" width="8" height="1" fill="#4AEDD9" opacity="0.45" />
      <rect x="5" y="13" width="14" height="1" fill="#4AEDD9" opacity="0.35" />
      {/* Center padlock motif */}
      <rect x="10" y="9" width="4" height="2" fill="#FCDB05" />
      <rect x="11" y="10" width="2" height="1" fill="#0E1220" />
      <rect x="9" y="11" width="6" height="5" fill="#090C16" />
      <rect x="10" y="12" width="4" height="3" fill="#FCDB05" />
      <rect x="11" y="13" width="2" height="1" fill="#090C16" />
    </svg>
  );
}

export function PixelBookIcon({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={`pixelated shrink-0 ${className}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2" y="2" width="12" height="12" fill="#090C16" />
      <rect x="3" y="3" width="10" height="10" fill="#7A4B2A" />
      <rect x="3" y="3" width="2" height="10" fill="#57331A" />
      <rect x="6" y="4" width="6" height="8" fill="#F4F7FF" />
      <rect x="7" y="5" width="4" height="1" fill="#4B4E5C" />
      <rect x="7" y="7" width="4" height="1" fill="#4B4E5C" />
      <rect x="7" y="9" width="3" height="1" fill="#5DAE3B" />
      <rect x="11" y="2" width="2" height="3" fill="#FCDB05" />
    </svg>
  );
}

export function PixelSocialIcon({
  icon,
  className = "w-4 h-4",
}: {
  icon: "instagram" | "linkedin";
  className?: string;
}) {
  if (icon === "instagram") {
    return (
      <svg viewBox="0 0 16 16" className={`pixelated shrink-0 ${className}`} shapeRendering="crispEdges" aria-hidden="true">
        <rect x="2" y="2" width="12" height="12" fill="#F97316" />
        <rect x="3" y="3" width="10" height="10" fill="#0E1220" />
        <rect x="10" y="4" width="2" height="2" fill="#FCDB05" />
        <rect x="6" y="6" width="4" height="4" fill="#4AEDD9" />
        <rect x="7" y="7" width="2" height="2" fill="#0E1220" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" className={`pixelated shrink-0 ${className}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2" y="2" width="12" height="12" fill="#4AEDD9" />
      <rect x="3" y="3" width="10" height="10" fill="#0E1220" />
      <rect x="4" y="4" width="2" height="2" fill="#4AEDD9" />
      <rect x="4" y="7" width="2" height="5" fill="#4AEDD9" />
      <rect x="7" y="7" width="2" height="5" fill="#4AEDD9" />
      <rect x="9" y="7" width="2" height="1" fill="#4AEDD9" />
      <rect x="10" y="8" width="2" height="4" fill="#4AEDD9" />
    </svg>
  );
}

export function PixelAvatarPortrait({ className = "w-full h-full" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`pixelated ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="16-bit pixel avatar"
    >
      <rect width="24" height="24" fill="#151B2E" />
      <rect x="2" y="2" width="2" height="2" fill="#1C243C" />
      <rect x="20" y="3" width="2" height="2" fill="#1C243C" />
      <rect x="3" y="19" width="2" height="2" fill="#1C243C" />
      <rect x="7" y="4" width="10" height="3" fill="#303B5E" />
      <rect x="6" y="6" width="12" height="2" fill="#4AEDD9" />
      <rect x="7" y="8" width="10" height="7" fill="#E3B18A" />
      <rect x="8" y="10" width="2" height="2" fill="#090C16" />
      <rect x="14" y="10" width="2" height="2" fill="#090C16" />
      <rect x="10" y="13" width="4" height="1" fill="#9E6A4C" />
      <rect x="5" y="15" width="14" height="9" fill="#5DAE3B" />
      <rect x="9" y="15" width="6" height="9" fill="#3F7E24" />
      <rect x="11" y="17" width="2" height="2" fill="#FCDB05" />
    </svg>
  );
}

export function PixelDiamondOre({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect width="16" height="16" fill="#090C16" />
      <rect x="1" y="1" width="14" height="14" fill="#5D6478" />
      <rect x="2" y="2" width="12" height="12" fill="#70778E" />
      <rect x="3" y="3" width="3" height="2" fill="#4AEDD9" />
      <rect x="4" y="3" width="1" height="1" fill="#C4FFF7" />
      <rect x="9" y="4" width="3" height="3" fill="#4AEDD9" />
      <rect x="10" y="5" width="1" height="1" fill="#C4FFF7" />
      <rect x="3" y="9" width="4" height="3" fill="#1EA697" />
      <rect x="4" y="9" width="2" height="2" fill="#4AEDD9" />
      <rect x="10" y="10" width="2" height="3" fill="#4AEDD9" />
    </svg>
  );
}

export function PixelSunMoonIcon({
  mode,
  className = "w-4 h-4",
}: {
  mode: "day" | "night";
  className?: string;
}) {
  if (mode === "day") {
    return (
      <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
        <rect x="5" y="5" width="6" height="6" fill="#FCDB05" />
        <rect x="7" y="1" width="2" height="2" fill="#F97316" />
        <rect x="7" y="13" width="2" height="2" fill="#F97316" />
        <rect x="1" y="7" width="2" height="2" fill="#F97316" />
        <rect x="13" y="7" width="2" height="2" fill="#F97316" />
        <rect x="3" y="3" width="2" height="2" fill="#FCDB05" />
        <rect x="11" y="3" width="2" height="2" fill="#FCDB05" />
        <rect x="3" y="11" width="2" height="2" fill="#FCDB05" />
        <rect x="11" y="11" width="2" height="2" fill="#FCDB05" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="5" y="2" width="5" height="2" fill="#4AEDD9" />
      <rect x="3" y="4" width="4" height="8" fill="#4AEDD9" />
      <rect x="5" y="12" width="6" height="2" fill="#4AEDD9" />
      <rect x="7" y="4" width="3" height="2" fill="#C4FFF7" />
      <rect x="11" y="5" width="2" height="2" fill="#FCDB05" />
    </svg>
  );
}

/**
 * Original GameForge blocky creature ("Forge Golem" / "Spark Beetle") — completely original sprite.
 */
export function PixelForgeMob({
  variant = "forge-golem",
  className = "w-10 h-10",
}: {
  variant?: string;
  className?: string;
}) {
  const isBeetle = variant.includes("beetle");
  const isSlime = variant.includes("slime");
  const body = isBeetle ? "#F97316" : isSlime ? "#5DAE3B" : "#4AEDD9";
  const accent = isBeetle ? "#FCDB05" : isSlime ? "#77D952" : "#FCDB05";
  const dark = isBeetle ? "#882319" : isSlime ? "#3F7E24" : "#1EA697";

  return (
    <svg viewBox="0 0 16 16" className={`pixelated ${className}`} shapeRendering="crispEdges" aria-hidden="true">
      {/* Antenna / crown */}
      <rect x="4" y="1" width="2" height="2" fill={accent} />
      <rect x="10" y="1" width="2" height="2" fill={accent} />
      {/* Body block */}
      <rect x="3" y="3" width="10" height="9" fill="#090C16" />
      <rect x="4" y="4" width="8" height="7" fill={body} />
      <rect x="4" y="9" width="8" height="2" fill={dark} />
      {/* Expressive visor eyes */}
      <rect x="5" y="6" width="2" height="2" fill="#090C16" />
      <rect x="9" y="6" width="2" height="2" fill="#090C16" />
      <rect x="7" y="8" width="2" height="1" fill={accent} />
      {/* Tiny voxel feet */}
      <rect x="4" y="12" width="3" height="3" fill="#090C16" />
      <rect x="9" y="12" width="3" height="3" fill="#090C16" />
      <rect x="5" y="12" width="1" height="2" fill={accent} />
      <rect x="10" y="12" width="1" height="2" fill={accent} />
    </svg>
  );
}

export function IsometricVoxelBlock({
  topColor = "#5DAE3B",
  leftColor = "#7A4B2A",
  rightColor = "#57331A",
  size = 44,
  className = "",
  style,
}: {
  topColor?: string;
  leftColor?: string;
  rightColor?: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      style={{ width: size, height: size, ...style }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" className="w-full h-full pixelated" shapeRendering="crispEdges">
        {/* Top face */}
        <polygon points="16,2 30,9 16,16 2,9" fill={topColor} stroke="#090C16" strokeWidth="1.5" />
        {/* Left face */}
        <polygon points="2,9 16,16 16,30 2,23" fill={leftColor} stroke="#090C16" strokeWidth="1.5" />
        {/* Right face */}
        <polygon points="30,9 16,16 16,30 30,23" fill={rightColor} stroke="#090C16" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
