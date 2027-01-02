import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const escape = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://www.alphamovies.ng');
  const baseUrl = base.toString().replace(/\/$/, '');
  const all = (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);

  const urls = all
    .map((item) => {
      const { title, description, poster, video, year } = item.data;
      const pageUrl = `${baseUrl}/work/${item.id}`;
      const thumbnail = new URL(poster, base).href;
      const content = new URL(video, base).href;
      const publicationDate = `${year || '2025'}-01-01`;
      return `  <url>
    <loc>${escape(pageUrl)}</loc>
    <video:video>
      <video:thumbnail_loc>${escape(thumbnail)}</video:thumbnail_loc>
      <video:title>${escape(title)}</video:title>
      <video:description>${escape(description || `${title} by Alpha Movies Ltd.`)}</video:description>
      <video:content_loc>${escape(content)}</video:content_loc>
      <video:publication_date>${publicationDate}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
      <video:requires_subscription>no</video:requires_subscription>
    </video:video>
  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
