import { useState } from "react";

export const LOGO_URL = "https://i.imgur.com/gktlgeO.jpeg";

interface Props {
  /** Display size in px (square) */
  size?: number;
  /** Extra classes */
  className?: string;
  /** Whether to render inside the branded rounded tile */
  inTile?: boolean;
  /** Variant: 'light' places on dark backgrounds, 'dark' on light backgrounds */
  variant?: "light" | "dark";
}

/**
 * Passionflame Global Ministries logo.
 * Falls back to the flame glyph if the remote image fails to load.
 */
export function Logo({
  size = 40,
  className = "",
  inTile = true,
  variant = "dark",
}: Props) {
  const [errored, setErrored] = useState(false);

  const tileSize = size;
  const imgSize = inTile ? Math.round(size * 0.92) : size;

  if (inTile) {
    const tileBg =
      variant === "dark"
        ? "bg-gradient-to-br from-[#0B1E3F] to-[#1e3a8a]"
        : "bg-gradient-to-br from-[#D4A437] to-[#E6B84A]";
    const fallbackColor = variant === "dark" ? "text-[#D4A437]" : "text-[#0B1E3F]";

    return (
      <div
        className={`${tileBg} rounded-lg flex items-center justify-center shadow-md overflow-hidden ${className}`}
        style={{ width: tileSize, height: tileSize }}
      >
        {errored ? (
          <span className={`${fallbackColor} text-lg`}>🔥</span>
        ) : (
          <img
            src={LOGO_URL}
            alt="Passionflame Global Ministries"
            onError={() => setErrored(true)}
            className="object-contain"
            style={{ width: imgSize, height: imgSize }}
            draggable={false}
          />
        )}
      </div>
    );
  }

  // Raw logo (no tile)
  if (errored) {
    return (
      <span
        className={`inline-flex items-center justify-center ${
          variant === "dark" ? "text-[#0B1E3F]" : "text-white"
        } ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.5 }}
        aria-label="Passionflame Global Ministries"
      >
        🔥
      </span>
    );
  }

  return (
    <img
      src={LOGO_URL}
      alt="Passionflame Global Ministries"
      onError={() => setErrored(true)}
      className={`object-contain ${className}`}
      style={{ width: size, height: size }}
      draggable={false}
    />
  );
}
