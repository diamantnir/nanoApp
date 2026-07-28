import Constants from "expo-constants";

const APP_ORIGIN = `https://${
  Constants.expoConfig?.android?.package ??
  Constants.expoConfig?.ios?.bundleIdentifier ??
  "com.nanoapp.app"
}`;

/** Extracts an 11-char YouTube video id from common URL formats. */
export function extractYouTubeVideoId(url: string): string | null {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

/** Returns YouTube embed URL if `url` looks like a YouTube link; otherwise returns `url`. */
export function embedVideoUrl(url: string): string {
  const id = extractYouTubeVideoId(url);
  if (id) {
    return `https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0&modestbranding=1&controls=1`;
  }
  return url;
}

export type VideoWebViewSource =
  | { uri: string; headers?: Record<string, string> }
  | { html: string; baseUrl: string };

/**
 * WebView source for tutorial videos. YouTube requires a valid Referer — use HTML
 * + baseUrl (or Referer header) to avoid error 153 in mobile WebViews.
 */
export function youtubeWebViewSource(url: string): VideoWebViewSource | null {
  if (!url) return null;

  const id = extractYouTubeVideoId(url);
  if (!id) return { uri: url };

  const embedUrl =
    `https://www.youtube-nocookie.com/embed/${id}` +
    "?playsinline=1&rel=0&modestbranding=1&controls=1&enablejsapi=1";

  const html = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 100%; height: 100%; background: #000; overflow: hidden; }
      iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
    </style>
  </head>
  <body>
    <iframe
      src="${embedUrl}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
      allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin"
    ></iframe>
  </body>
</html>`;

  return { html, baseUrl: APP_ORIGIN };
}
