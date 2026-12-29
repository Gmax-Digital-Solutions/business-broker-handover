import Image from "next/image";
import { images, type ImageKey } from "@/config/images";

/** A photo from src/config/images.ts. Its box is cropped in handover.css. */
export function Photo({
  photo,
  alt,
  className,
  sizes = "(width <= 900px) 100vw, 50vw",
  first = false,
}: {
  photo: ImageKey;
  alt?: string;
  className?: string;
  sizes?: string;
  /** On screen when the page opens, so load it first. */
  first?: boolean;
}) {
  const p = images[photo];
  return (
    <Image
      src={p.src}
      alt={alt ?? p.alt}
      width={p.width}
      height={p.height}
      sizes={sizes}
      preload={first}
      className={className}
    />
  );
}
