// robots.txt: tells search engines they're welcome to read the whole site,
// and where the sitemap is.
import type { APIRoute } from 'astro';
import { homeUrl } from '../lib/urls';

export const GET: APIRoute = ({ site }) => {
  const home = homeUrl(site);
  const lines = ['User-agent: *', 'Allow: /'];
  if (home) lines.push('', `Sitemap: ${home}sitemap.xml`);
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
