// Full web addresses (https://...), which search engines and link previews need.
// The site's address (SITE_URL) is only set when GitHub builds the site, so when
// running locally these return undefined and the tags that use them are left out.

/** The address of the home page, e.g. https://example.github.io/mom_dog_website/ */
export function homeUrl(site: URL | undefined): string | undefined {
  return site ? new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href : undefined;
}

/** A full address for a path on the site, e.g. an image Astro has built. */
export function fullUrl(path: string, site: URL | undefined): string | undefined {
  return site ? new URL(path, site).href : undefined;
}
