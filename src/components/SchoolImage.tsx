"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

interface SchoolImageProps extends Omit<ImageProps, "onError"> {
  /** Optional short label displayed on the gradient fallback if the image is missing. */
  fallbackLabel?: string;
  /** Tailwind classes applied to the gradient fallback container. */
  fallbackClassName?: string;
  /** Compact emblem style for small slots such as the navbar logo. */
  compact?: boolean;
}

/**
 * Safe wrapper around `next/image`.
 * If the configured image file is missing or fails to load, renders a clean
 * maroon-to-green gradient placeholder driven by theme CSS variables—never crashes.
 */
export function SchoolImage({
  src,
  alt,
  className = "",
  fallbackLabel,
  fallbackClassName = "",
  compact = false,
  fill,
  width,
  height,
  ...rest
}: SchoolImageProps) {
  const [hasError, setHasError] = useState(false);
  const srcString = typeof src === "string" ? src.trim() : "";
  const isMissing = !srcString || hasError;

  if (isMissing) {
    const label = fallbackLabel || alt;
    const sizeClasses = fill ? "absolute inset-0 h-full w-full" : "h-full w-full";
    const style = !fill && width && height ? { width, height } : undefined;

    return (
      <div
        role="img"
        aria-label={alt}
        style={style}
        className={`${sizeClasses} flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-accent text-center text-white ${fallbackClassName}`}
      >
        {compact ? (
          <span className="font-serif text-sm font-bold tracking-wider uppercase">
            {label
              .split(/\s+/)
              .slice(0, 2)
              .map((word) => word[0] ?? "")
              .join("")}
          </span>
        ) : (
          <div className="flex max-w-xs flex-col items-center gap-2 px-6 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10">
              <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
            </div>
            <p className="font-serif text-sm font-medium tracking-wide text-white/95">
              {label}
            </p>
            <span className="text-[11px] uppercase tracking-[0.18em] text-white/70">
              Replace image in public/images
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={className}
      onError={() => setHasError(true)}
      {...rest}
    />
  );
}
