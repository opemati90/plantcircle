import type { APIRoute } from 'astro';

const pages = [
  ['/', '1.0'],
  ['/how-it-works', '0.9'],
  ['/hosting', '0.8'],
  ['/safety', '0.7'],
  ['/faq', '0.8'],
  ['/about', '0.6'],
  ['/download', '0.8'],
  ['/privacy', '0.3'],
  ['/terms', '0.3'],
  ['/community-guidelines', '0.4'],
  ['/accessibility', '0.3'],
  ['/imprint', '0.2'],
];

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL('https://plantcircle.app')).origin;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([p, pr]) => `  <url><loc>${base}${p}</loc><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
