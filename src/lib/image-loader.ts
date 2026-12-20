/**
 * Static hosting has no image optimiser, so serve files as-is,
 * prefixed with the base path the site is deployed under.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  const url = src.startsWith("/") ? `${basePath}${src}` : src;
  return `${url}?w=${width}`;
}
