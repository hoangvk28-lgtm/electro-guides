import Image from "next/image";

/**
 * Author portrait.
 *
 * Framed at 2:3, the source photo's own aspect ratio, so the whole picture is
 * visible. The circular crop this replaced cut the top of the head and the
 * shoulders off at every size it was used.
 */
export function AuthorAvatar({
  src,
  alt,
  width,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  /** Rendered width in px. Height follows at 3/2. */
  width: number;
  className?: string;
  priority?: boolean;
}) {
  const height = Math.round((width * 3) / 2);
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-xl bg-surface-soft ${className}`}
      style={{ width, height }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={`${width}px`}
        className="object-cover"
        priority={priority}
      />
    </span>
  );
}
