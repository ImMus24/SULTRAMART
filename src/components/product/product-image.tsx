"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { PlaceholderArt } from "@/components/shared/placeholder-art";

/**
 * Renders a product image with an elegant fallback to brand placeholder art
 * when the artwork has not been generated yet.
 */
export function ProductImage({
  src,
  alt,
  className,
  width = 400,
  height = 400,
  priority = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  const [isLoaded, setIsLoaded] = useState(true);
  return (
    <div className={cn("relative aspect-square overflow-hidden bg-muted", className)}>
      {src && isLoaded ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={() => setIsLoaded(false)}
        />
      ) : (
        <PlaceholderArt category="product" label="SultraMart" className="h-full w-full" />
      )}
    </div>
  );
}
