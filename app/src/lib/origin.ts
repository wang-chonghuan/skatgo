/** Where the site lives. Its own module so the Vite config can read it without the page runtime. */
export const SITE_URL = 'https://skatgo.com'

/** A request for the site's `www` name: the same address on the apex, or null for any other host (SKATGO-254). */
export function apexOf(url: URL): string | null {
  return url.hostname === `www.${new URL(SITE_URL).hostname}` ? `${SITE_URL}${url.pathname}${url.search}` : null
}
