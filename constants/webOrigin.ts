/** Host where the Vite `static/` assets (e.g. brand-logos) are served — same as the deployed nano web app. */
export const WEB_ORIGIN = (process.env.EXPO_PUBLIC_WEB_ORIGIN ?? "https://watch.nanoclear.com").replace(
  /\/$/,
  "",
);

export function webAsset(path: string): string {
  const p = path.replace(/^\//, "");
  return `${WEB_ORIGIN}/${p}`;
}
