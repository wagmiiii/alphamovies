// Submit all site URLs to IndexNow (used by Bing, Yandex and others).
// The key lives in public/<key>.txt so it is served at https://<host>/<key>.txt.
// Run after a deploy: npm run indexnow
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'www.alphamovies.ng';
const SITE = `https://${HOST}`;
const publicDir = path.join(process.cwd(), 'public');
const keyFile = fs.readdirSync(publicDir).find((name) => /^[a-f0-9]{32}\.txt$/.test(name));
if (!keyFile) {
  console.error('No IndexNow key file found in public/. Expected a 32-character hex .txt file.');
  process.exit(1);
}
const key = keyFile.replace(/\.txt$/, '');

// Use the sitemap from the last build. Fall back to the live sitemap.
let xml;
const localSitemap = path.join(process.cwd(), 'dist', 'sitemap-0.xml');
if (fs.existsSync(localSitemap)) {
  xml = fs.readFileSync(localSitemap, 'utf8');
} else {
  const res = await fetch(`${SITE}/sitemap-0.xml`);
  if (!res.ok) {
    console.error(`Could not read sitemap: ${res.status}`);
    process.exit(1);
  }
  xml = await res.text();
}
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urlList.length) {
  console.error('No URLs found in the sitemap.');
  process.exit(1);
}

const body = {
  host: HOST,
  key,
  keyLocation: `${SITE}/${key}.txt`,
  urlList,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});

// IndexNow returns 200 (accepted) or 202 (accepted, key check pending).
if (res.ok) {
  console.log(`Submitted ${urlList.length} URLs to IndexNow. Status: ${res.status}`);
} else {
  console.error(`IndexNow rejected the request: ${res.status} ${res.statusText}`);
  console.error(await res.text());
  process.exit(1);
}
