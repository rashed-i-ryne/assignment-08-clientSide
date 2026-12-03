"use client";

import { useState } from "react";
import Image from "next/image";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80";

export const SafeImage = ({
  src,
  alt,
  fallbackSrc = FALLBACK_IMAGE,
  fill = false,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  className = "",
  priority = false,
}) => {
  const normalizedSrc =
    typeof src === "string" && src.trim().length > 0 ? src.trim() : fallbackSrc;
  const [failedSrc, setFailedSrc] = useState(null);

  const activeSrc = failedSrc === normalizedSrc ? fallbackSrc : normalizedSrc;

  const handleError = () => {
    if (activeSrc !== fallbackSrc) {
      setFailedSrc(normalizedSrc);
    }
  };

  if (fill) {
    return (
      <Image
        src={activeSrc}
        alt={alt || "GoodRoots community image"}
        fill
        sizes={sizes}
        priority={priority}
        onError={handleError}
        className={className}
      />
    );
  }

  return (
    <Image
      src={activeSrc}
      alt={alt || "GoodRoots community image"}
      width={width || 400}
      height={height || 300}
      sizes={sizes}
      priority={priority}
      onError={handleError}
      className={className}
    />
  );
};