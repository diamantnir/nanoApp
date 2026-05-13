/** Returns YouTube embed URL if `url` looks like a YouTube link; otherwise returns `url`. */
export function embedVideoUrl(url: string): string {
  if (!url) return url;
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (m) return `https://www.youtube.com/embed/${m[1]}?playsinline=1`;
  return url;
}
