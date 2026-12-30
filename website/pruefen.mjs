import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
process.chdir(import.meta.dirname);
const lesen = (p) => readFileSync(p, 'utf8');
for (const ziel of ['dist', 'beta', 'lokal']) {
  const basis = resolve(ziel);
  const hosts = new Map(
    ziel === 'beta'
      ? [
          ['beta.brygge.rs', 'brygge.rs'],
          ['beta-docs.brygge.rs', 'docs.brygge.rs'],
        ]
      : [
          ['brygge.rs', 'brygge.rs'],
          ['docs.brygge.rs', 'docs.brygge.rs'],
        ],
  );
  let anzahl = 0,
    seiten = 0;
  for (const [host, ordner] of hosts) {
    const root = join(basis, ordner);
    assert.equal(lesen(join(root, 'robots.txt')).includes('Disallow: /'), ziel === 'beta');
    for (const datei of readdirSync(root, { recursive: true }).filter((p) => p.endsWith('.html'))) {
      const pfad = join(root, datei),
        html = lesen(pfad);
      const url = ziel === 'lokal' ? pathToFileURL(pfad) : new URL(datei, 'https://' + host + '/');
      assert.equal(html.match(/<h1>/g)?.length, 1, datei);
      assert.equal(html.includes('noindex,nofollow'), ziel !== 'dist' || datei === '404.html');
      assert(!/undefined|href="(ZUSAMMEN|EINSTIEG|SECURITY)\.md/.test(html), datei);
      // Jeder Abschnitt ist eine eigene Seite, dort zeigt so etwas ins Leere.
      assert(!/(Befehle|Anleitung|Dienste) (oben|unten)|nächste[rn]? Abschnitt|steht am Ende/.test(html), datei);
      for (const titel of ['Impressum', 'Datenschutz']) {
        assert(html.includes('>' + titel + '</a>'), datei + ' – ' + titel);
      }
      if (ziel !== 'lokal') assert(!html.includes('mailto:'), 'Private Kontaktdaten im Server-Build');
      seiten++;
      for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        const u = new URL(link, url);
        if (u.protocol === 'mailto:') {
          assert.equal(ziel, 'lokal');
          continue;
        }
        if (u.hostname && !u.hostname.endsWith('brygge.rs')) {
          assert.equal(u.protocol, 'https:');
          continue;
        }
        let datei;
        if (ziel === 'lokal') {
          assert.equal(u.protocol, 'file:');
          datei = fileURLToPath(u);
        } else {
          assert(hosts.has(u.hostname), u.href);
          datei = join(
            basis,
            hosts.get(u.hostname),
            u.pathname,
            u.pathname.endsWith('/') ? 'index.html' : '',
          );
        }
        assert(datei.startsWith(basis + '/') && existsSync(datei), pfad + ' → ' + link);
        if (u.hash) assert(lesen(datei).includes('id="' + decodeURIComponent(u.hash.slice(1)) + '"'), link);
        anzahl++;
      }
    }
  }
  assert.equal(seiten, 28);
  console.log(ziel, seiten, 'HTML-Dateien,', anzahl, 'interne Ziele geprüft');
}
