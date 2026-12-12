import type { APIRoute } from 'astro';
import { BASE } from '../i18n/utils';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://tomato-black.github.io');
  const sitemap = new URL(`${BASE}sitemap-index.xml`, origin).href;
  const body = `User-agent: *
Allow: /

Sitemap: ${sitemap}
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
