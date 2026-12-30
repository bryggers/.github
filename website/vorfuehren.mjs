// Lokale Vorschau beider Domains aus dem fertigen Live-Build. Keine externen Schnittstellen.
import { mitKontakt } from './recht.mjs';
import { createServer } from 'node:http';
import { readFileSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';

const host = '127.0.0.1';
const seiten = [
  { domain: 'brygge.rs', port: 4323 },
  { domain: 'docs.brygge.rs', port: 4324 },
];
const typen = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

function laden(ordner, dateien = new Map(), prefix = '/') {
  for (const eintrag of readdirSync(ordner, { withFileTypes: true })) {
    const datei = join(ordner, eintrag.name);
    const pfad = prefix + eintrag.name;
    if (eintrag.isDirectory()) laden(datei, dateien, pfad + '/');
    if (!eintrag.isFile()) continue;
    const typ = typen[extname(datei)];
    if (!typ) throw new Error('Unbekannter Dateityp ' + eintrag.name);
    let inhalt = readFileSync(datei);
    if (typ.startsWith('text/')) {
      let text = inhalt.toString();
      if (typ.startsWith('text/html')) text = mitKontakt(text);
      for (const { domain, port } of seiten) {
        text = text.replaceAll('https://' + domain + '/', 'http://' + host + ':' + port + '/');
      }
      inhalt = Buffer.from(text);
    }
    const daten = { typ, inhalt };
    dateien.set(pfad, daten);
    if (eintrag.name === 'index.html') dateien.set(prefix, daten);
  }
  return dateien;
}

for (const { domain, port } of seiten) {
  const basis = 'http://' + host + ':' + port;
  const dateien = laden(join(import.meta.dirname, 'dist', domain));
  createServer((req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.setHeader('Referrer-Policy', 'no-referrer');
    if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    let url;
    try {
      url = new URL(req.url, basis);
    } catch {
      return res.writeHead(400).end();
    }
    const pfad = url.pathname;
    if (dateien.has(pfad + '/')) {
      return res.writeHead(301, { Location: pfad + '/' + url.search }).end();
    }
    const treffer = dateien.get(pfad);
    const { typ, inhalt } = treffer ?? dateien.get('/404.html');
    res.writeHead(treffer ? 200 : 404, { 'Content-Type': typ, 'Content-Length': inhalt.length });
    res.end(req.method === 'HEAD' ? undefined : inhalt);
  }).listen(port, host, () => console.log(domain, basis + '/'));
}
