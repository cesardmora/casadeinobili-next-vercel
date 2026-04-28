import { assetPath } from "@/lib/properties";

type ResponsiveImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  widths?: number[];
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
};

function variantFor(path: string, width: number) {
  const normalized = assetPath(path);
  return normalized.replace(/(\.[a-z0-9]+)$/i, `-${width}$1`);
}

export function ResponsiveImage({
  src,
  alt,
  className,
  sizes = "100vw",
  widths = [480, 768, 1200, 1600],
  loading = "lazy",
  fetchPriority,
}: ResponsiveImageProps) {
  const normalized = assetPath(src);
  const srcSet = widths.map((width) => `${variantFor(src, width)} ${width}w`).join(", ");

  return (
    <img
      src={normalized}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
    />
  );
}

