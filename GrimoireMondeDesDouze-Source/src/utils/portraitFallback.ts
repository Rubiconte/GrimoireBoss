export const FALLBACK_SILHOUETTE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260"><rect width="200" height="260" fill="#ebd6a9"/><circle cx="100" cy="96" r="36" fill="#b89660"/><path d="M40 228 C46 164, 154 164, 160 228 Z" fill="#b89660"/></svg>`
  );

export function handlePortraitError(
  img: HTMLImageElement,
  fallbackUrl?: string
): void {
  if (fallbackUrl && img.dataset.triedFallback !== '1') {
    img.dataset.triedFallback = '1';
    img.src = fallbackUrl;
    return;
  }
  if (img.src !== FALLBACK_SILHOUETTE) {
    img.src = FALLBACK_SILHOUETTE;
  }
}
