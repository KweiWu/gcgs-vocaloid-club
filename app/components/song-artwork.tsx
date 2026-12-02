
import Image from "next/image";
import { Music2 } from "lucide-react";

type SongArtworkProps = {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function SongArtwork({
  src,
  alt,
  className = "",
  priority = false,
}: SongArtworkProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[var(--md-sys-color-surface-container)] ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          unoptimized
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      ) : (
        <Music2
          aria-hidden="true"
          className="h-12 w-12 text-[var(--md-sys-color-on-surface-variant)] opacity-50"
          strokeWidth={1.25}
        />
      )}
    </div>
  );
}
