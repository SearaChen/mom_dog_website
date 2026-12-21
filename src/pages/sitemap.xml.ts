// sitemap.xml: the list of pages on the site, for search engines.
// There's only the one page. If more pages are added, list them here too.
import type { APIRoute } from 'astro';
import { homeUrl } from '../lib/urls';

export const GET: APIRoute = ({ site }) => {
  const home = homeUrl(site);
  const urls = home ? `  <url><loc>${home}</loc></url>\n` : '';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
