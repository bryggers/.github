import { readFileSync, mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { mitKontakt, rechtliches } from './recht.mjs';
import { einrichten, kopierePakete } from './einrichten.mjs';
import { marked } from 'marked';
import assert from 'node:assert/strict';

process.chdir(import.meta.dirname);
const beta = process.argv.includes('--beta');
const lokal = process.argv.includes('--lokal');
const ziel = lokal ? 'lokal' : beta ? 'beta' : 'dist';
const web = 'https://' + (beta ? 'beta.' : '') + 'brygge.rs';
const docs = 'https://' + (beta ? 'beta-docs.' : 'docs.') + 'brygge.rs';
const github = 'https://github.com/bryggers';
const lesen = (name) => readFileSync(name, 'utf8');
function schreiben(p, s) {
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, s);
}
const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const text = (s) =>
  s
    .replace(/<figure class="schaubild"[\s\S]*?<\/figure>/g, ' ')
    .replace(/<div class="weg" role="img" aria-label="([^"]+)">.*?<\/div>/g, ' ($1) ')
    .replaceAll('<wbr>', '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');
marked.use({
  renderer: {
    html() {
      throw Error('HTML ist in den beiden Anleitungen nicht vorgesehen');
    },
  },
});
const symbol = (id) => `<img class="icon" src="/grafik/${id}-rund.svg" width="44" height="44" alt="">`;
const pfeil = '<span aria-hidden="true">→</span>';
const buch =
  '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/></svg>';
const gitIcon =
  '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .7a11.6 11.6 0 0 0-3.66 22.6c.58.1.79-.25.79-.56v-2.2c-3.24.7-3.92-1.37-3.92-1.37-.52-1.35-1.29-1.71-1.29-1.71-1.06-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.04 1.77 2.71 1.26 3.38.96.11-.75.4-1.26.74-1.55-2.58-.29-5.3-1.29-5.3-5.74 0-1.27.46-2.3 1.2-3.12-.12-.29-.52-1.47.12-3.07 0 0 .99-.32 3.2 1.19a11.2 11.2 0 0 1 5.84 0c2.22-1.51 3.2-1.19 3.2-1.19.64 1.6.24 2.78.12 3.07.74.82 1.2 1.85 1.2 3.12 0 4.46-2.73 5.44-5.32 5.73.42.36.79 1.07.79 2.16v3.23c0 .31.2.67.8.56A11.6 11.6 0 0 0 12 .7Z"/></svg>';

const apps = [
  [
    'styr',
    'Styr',
    'Einkauf und Vorrat',
    'Wer im Laden die Milch abhakt, hakt sie für alle ab.',
    'In der Küche',
    'Auf der Liste stehen Mineralwasser, Batterien und Spülmittel.',
    'Plane das Essen für die Woche. Styr zeigt dir, welche Rezepte zu den Vorräten passen. Beim Kochen kannst du die einzelnen Schritte durchgehen und Timer stellen.',
    'https://github.com/sty-re/styr',
  ],
  [
    'pleje',
    'Pleje',
    'Geräte und Wartung',
    'Wann habt ihr zuletzt den Filter gewechselt? Pleje merkt es sich.',
    'Im Hauswirtschaftsraum',
    'Die Erinnerung für den Filter ist überfällig. Am Donnerstag droht Frost.',
    'Lege ein Gerät aus einer Vorlage an und trage die letzte Wartung ein. Pleje berechnet den nächsten Termin. Das geht auch ohne Home Assistant.',
    'https://github.com/bryggers/pleje',
  ],
  [
    'vink',
    'Vink',
    'Alarme',
    'Die Batterie im Fensterkontakt ist fast leer. Vink sagt euch Bescheid.',
    'Im Bad',
    'Die Batterie des Fensterkontakts hat noch sechs Prozent.',
    'Vink nimmt Alarme von Pleje, Home Assistant oder einer eigenen Quelle entgegen. Alle Angemeldeten können die Meldungen sehen und bearbeiten. Wenn die Ursache behoben ist, gibt die Quelle Entwarnung.',
    'https://github.com/bryggers/vink',
  ],
  [
    'kvit',
    'Kvit',
    'Post und Rechnungen',
    'Kvit zeigt euch, welche Rechnung noch offen ist und wann sie fällig wird.',
    'Im Büro',
    'Eine Rechnung vom Schornsteinfeger mit markiertem Betrag und Zahlungsfrist.',
    'Du brauchst ein bestehendes Paperless-ngx ab 3.1. Starte mit „Nur lesen“. Kvit liest Zahlungsdaten unter anderem aus E-Rechnungen und GiroCodes. Überweisen musst du selbst.',
    'https://github.com/bryggers/kvit',
  ],
  [
    'hus',
    'Hus',
    'Licht und Türen',
    'Unten brennt noch Licht. Hus zeigt dir, wo.',
    'Im Wohnzimmer',
    'Grundriss in Hus am Abend. Im Wohnzimmer und im Flur ist Licht an.',
    'Hus liest Räume und Geräte aus Home Assistant. Im Grundriss siehst du, ob die Terrassentür offen steht. Tippe auf ein Zimmer, um das Licht zu schalten oder die Rollläden zu öffnen.',
    'https://github.com/bryggers/hus',
  ],
].map(([id, name, thema, beispiel, raum, alt, mehr, repo]) => ({
  id,
  name,
  thema,
  beispiel,
  raum,
  alt,
  mehr,
  repo,
}));

// Was die Apps zusammen tun. Das erste Beispiel steht groß auf der Startseite. Jedes führt zu seinem Abschnitt im Kapitel
// „Wie die Apps zusammenarbeiten“ und braucht dort dieselbe Überschrift.
const beispiele = [
  {
    titel: 'Eine Batterie wird leer',
    weg: ['Home Assistant', 'vink', 'styr', 'pleje'],
    text: 'Home Assistant merkt, dass der Fensterkontakt im Bad nur noch 6\u00a0% hat. Zwei Tipps in Vink, den Rest sagen sich die Apps selbst.',
    schritte: [
      ['vink', 'Vink meldet sich', '„Fensterkontakt Bad 6\u00a0% · CR2032, keine im Vorrat“. Den Typ kennt Pleje, den Vorrat Styr.'],
      ['styr', '„Auf die Einkaufsliste“', 'Ein Tipp am Alarm, und die Batterie steht in Styr, zwischen Mineralwasser und Spülmittel.'],
      ['pleje', '„Batterie gewechselt“', 'Noch ein Tipp. Pleje trägt den Tag ein, und Styr hat eine Zelle weniger.'],
      ['vink', 'Vink gibt Ruhe', 'Meldet der Kontakt seinen neuen Stand, ist der Alarm vorbei.'],
    ],
  },
  {
    titel: 'Das Sieb ist wieder sauber',
    weg: ['pleje', 'vink'],
    text: 'Die Reinigung der Spülmaschine ist überfällig. Pleje meldet das an Vink. Sobald jemand in Pleje die Reinigung einträgt, verschwindet der Alarm für alle.',
  },
  {
    titel: 'Der Einkauf ist eingeräumt',
    weg: ['Paperless-ngx', 'kvit', 'styr'],
    text: 'Den Kassenbon scannst du wie jeden anderen Beleg. Kvit liest ihn mit KI, und ein Tipp räumt den Einkauf in Styrs Vorrat. Von der Liste ist er dann auch weg.',
  },
  {
    titel: 'Noch fünf Spültabs',
    weg: ['Home Assistant', 'pleje', 'styr'],
    text: 'Nach jedem Spülgang zählt Pleje einen Tab weniger. Sind nur noch fünf da, erinnert es ans Nachkaufen. Ein Tipp, und sie stehen in Styr auf der Einkaufsliste.',
  },
  {
    titel: 'Frost ab Donnerstag',
    weg: ['Home Assistant', 'pleje', 'styr'],
    text: 'Pleje liest die Vorhersage mit. Bis Mittwoch muss der Außenwasserhahn abgedreht sein, und in Styr steht auf „Heute“, dass etwas zu pflegen ist.',
  },
  {
    titel: 'Die Milch ist alle',
    weg: ['Home Assistant', 'styr'],
    text: '„Füge Milch zur Einkaufsliste hinzu“, sagst du in der Küche. Home Assistant setzt sie in Styr auf die Liste. Wer gerade im Laden steht, sieht sie sofort.',
  },
  {
    titel: 'Die Wäsche läuft noch',
    weg: ['pleje', 'Home Assistant', 'hus'],
    text: 'Seit wann, steht in Hus. Darunter erinnert Pleje daran, die Trommel zu reinigen. Abhaken geht gleich dort.',
  },
];

// Ein Abschnitt der öffentlichen Anleitung wird eine Seite. Unbekannte Überschriften stoppen den Bau.
const abschnitte = new Map();
const slug = (titel) =>
  titel
    .toLowerCase()
    .replace(/[^\p{L}\d -]/gu, '')
    .replaceAll(' ', '-');
for (const datei of ['EINSTIEG.md', 'ZUSAMMEN.md']) {
  for (const [, titel, md] of lesen('../' + datei).matchAll(
    /^#{1,2} (.+)\n([\s\S]*?)(?=^#{1,2} |(?![\s\S]))/gm,
  )) {
    assert(!abschnitte.has(slug(titel)));
    abschnitte.set(slug(titel), { titel, md, datei });
  }
}
const gruppen = {
  Einstieg: [
    ['welche-app-brauche-ich', '', 'Welche App?'],
    ['was-schon-da-sein-muss', 'voraussetzungen', 'Voraussetzungen'],
    ['wenn-ihr-mehrere-seid', 'haushalt', 'Mehrere Personen'],
    ['wie-die-apps-zusammenarbeiten', 'zusammenspiel', 'Zusammenspiel'],
  ],
  Installation: [
    ['fünf-apps-auf-einem-rechner', 'installation', 'Docker Compose'],
    ['https', 'https', 'HTTPS'],
    ['ein-ordner-je-app', 'ordner', 'Ordner anlegen'],
    ['starten', 'starten', 'Erster Start'],
    ['eine-zweite-person-einladen', 'einladen', 'Person einladen'],
    ['verbinden', 'verbinden', 'Apps verbinden'],
    ['der-erste-alarm-ohne-alertmanager', 'erster-alarm', 'Erster Alarm'],
  ],
  'Je nach Aufbau': [
    ['wenn-du-home-assistant-verwendest', 'home-assistant', 'Home Assistant'],
    ['docker-apps-mit-home-assistant-verbinden', 'integrationen', 'Integrationen'],
    ['mit-portainer-oder-dockge', 'portainer', 'Portainer oder Dockge'],
    ['in-proxmox-oder-mit-podman', 'proxmox', 'Proxmox oder Podman'],
    ['hus-mit-home-assistant-verbinden', 'hus-verbinden', 'Hus verbinden'],
    ['docker-dienste-im-heimnetz-freigeben', 'heimnetz', 'Im Heimnetz freigeben'],
  ],
  Betrieb: [
    ['sichern-und-aktualisieren', 'sicherung', 'Sichern und aktualisieren'],
    ['wenn-etwas-schiefgeht', 'hilfe', 'Probleme lösen'],
    ['fehler-oder-wunsch-melden', 'melden', 'Fehler melden'],
  ],
};
const seiten = Object.entries(gruppen).flatMap(([gruppe, zeilen]) =>
  zeilen.map(([key, id, kurz]) => {
    assert(abschnitte.has(key), key);
    return { gruppe, key, id, kurz, pfad: id ? '/' + id + '/' : '/', ...abschnitte.get(key) };
  }),
);
assert.equal(new Set(seiten.map((s) => s.key)).size, abschnitte.size);
// „Weiter“ führt nur über das, was jeder braucht. Die Kapitel „Je nach Aufbau“ hängen daneben: woher, wohin.
const weg = seiten.filter((s) => s.gruppe !== 'Je nach Aufbau');
const daneben = {
  'home-assistant': ['installation', 'https'],
  integrationen: ['starten', 'verbinden'],
  portainer: ['installation', 'starten'],
  proxmox: ['installation', 'https'],
  'hus-verbinden': ['starten', 'einladen'],
  heimnetz: ['verbinden', 'erster-alarm'],
};
const einstieg = seiten[0];
const tabelle = marked.lexer(einstieg.md).find((t) => t.type === 'table');
assert.equal(tabelle.rows.length, apps.length);
apps.forEach((app, i) => {
  const [zweck, link, probe] = tabelle.rows[i];
  const token = link.tokens[0];
  assert(token.text.startsWith(app.name));
  Object.assign(app, { probe: probe.text, install: token.href, aktion: token.text, zweck: zweck.text });
});
// Die App-Icons der fremden Projekte, wie sie sie selbst veröffentlichen. Eine eigene Kachel um das nackte Logo erlaubt
// Home Assistant nicht. Quellen, Regeln und Lizenzen stehen in grafik/LOGOS.txt.
const fremd = {
  'Home Assistant': { bild: '<img class="fremd" src="/grafik/home-assistant.png" width="44" height="44" alt="">', link: 'https://www.home-assistant.io/' },
  'Paperless-ngx': { bild: '<img class="fremd weiss" src="/grafik/paperless-ngx.png" width="44" height="44" alt="">', link: 'https://docs.paperless-ngx.com/' },
};
const wegbild = ({ weg }) => {
  const namen = weg.map((w) => (fremd[w] ? w : apps.find((a) => a.id === w).name));
  const teile = weg.map((w) => fremd[w]?.bild ?? symbol(w));
  return `<div class="weg" role="img" aria-label="${namen.join(', dann ')}">${teile.join(pfeil)}</div>`;
};
// Der Link ist nur die Überschrift, anklicken lässt sich die ganze Karte (stil.css). So liest ein Vorleseprogramm nicht alles als Link vor.
const lage = (b) => `<h3><a href="${docs}/zusammenspiel/#${slug(b.titel)}">${b.titel}.${pfeil}</a></h3>`;
einstieg.md = einstieg.md.replace(tabelle.raw, '');
// Auf GitHub stehen die Abschnitte untereinander, hier hat jeder seine Seite. Was dort nach oben oder unten
// zeigt, bekommt deshalb einen Link. Steht eine Stelle nicht mehr in der Anleitung, stoppt der Bau.
const verweise = {
  installation: [['Was dort anders ist, steht am Ende.', 'Was dort anders ist, steht auf den beiden Seiten.']],
  'home-assistant': [
    ['Die Befehle unten ausführen.', 'Die Befehle ab [HTTPS](/https/) ausführen.'],
    [
      'im Tailscale-Block und den Aufruf von `vorbereiten` weg',
      'im [Tailscale-Block](/https/) und den [Aufruf von `vorbereiten`](/ordner/) weg',
    ],
    ['Die Docker-Dienste unten einrichten.', 'Die Docker-Dienste [ab HTTPS](/https/) einrichten.'],
  ],
  https: [
    ['in der Tabelle', 'in der [Tabelle mit den Adressen](/starten/)'],
    ['legt erst der nächste Abschnitt an', 'legt erst [der nächste Schritt](/ordner/) an'],
    ['sobald es der nächste Abschnitt angelegt hat', 'sobald es [der nächste Schritt](/ordner/) angelegt hat'],
  ],
  starten: [
    ['den betroffenen Block noch einmal aus', 'den betroffenen Block [bei den Ordnern](/ordner/) noch einmal aus'],
    [
      'unten mit Pleje den ersten Alarm ausprobieren',
      'mit Pleje [den ersten Alarm ausprobieren](/erster-alarm/)',
    ],
  ],
  verbinden: [['aus der Tabelle', 'aus der [Tabelle mit den Adressen](/starten/)']],
  'erster-alarm': [['Verbinde Pleje mit Vink.', '[Verbinde Pleje mit Vink](/verbinden/).']],
  heimnetz: [['Die Befehle oben öffnen', 'Die [Befehle beim Anlegen der Ordner](/ordner/) öffnen']],
  portainer: [['aus der Anleitung oben', 'aus der [Anleitung für Docker Compose](/ordner/)']],
  sicherung: [['folgst du dieser Anleitung bis vor', 'folgst du der [Installation](/installation/) bis vor']],
};
for (const id of Object.keys(verweise)) assert(seiten.some((s) => s.id === id), id);
for (const s of seiten) {
  let md = s.md;
  for (const [alt, neu] of verweise[s.id] ?? []) {
    // Die Anleitung ist umbrochen, ein Leerzeichen kann dort auch ein Zeilenende sein.
    const stelle = new RegExp(alt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replaceAll(' ', '\\s+'));
    assert(stelle.test(md), s.id + ': „' + alt + '“ steht nicht mehr in der Anleitung');
    md = md.replace(stelle, () => neu);
  }
  const vorher = {
    https: 'Beginne mit den [Voraussetzungen für Docker Compose](/installation/).',
    ordner:
      'Lass die Bash aus dem [HTTPS-Schritt](/https/) offen. Dort ist der Rechnername in `HAUS` gesetzt. Führe die folgenden Befehle in derselben Bash aus. Wechsle vorher in einen leeren Ordner, dort kommen die Apps hinein. Läuft eine App schon, nimm den Ordner, in dem ihrer liegt.',
    starten:
      'Dafür brauchst du die [vorbereiteten Ordner](/ordner/). Führe den Block dort aus, wo sie liegen. Gibt er nichts aus, stehst du im falschen Ordner.',
    portainer:
      'Das ersetzt die Befehle unter [Ein Ordner je App](/ordner/) und [Starten](/starten/).',
    heimnetz:
      'Das brauchst du nur, wenn eine App in [Home Assistant](/home-assistant/) die anderen sonst nicht erreicht.',
  };
  const nachher = {
    portainer:
      'Laufen die Stacks, geht es mit den [Adressen und ersten Schritten](/starten/) weiter. Was Kvit in Paperless braucht, steht bei [Ein Ordner je App](/ordner/).',
  };
  md = [vorher[s.id], md, nachher[s.id]].filter(Boolean).join('\n\n');
  s.html = marked
    .parse(md)
    .replace(/href="(EINSTIEG|ZUSAMMEN|SECURITY)\.md(?:#([^"]+))?"/g, (_, quelle, anker) => {
      if (quelle === 'SECURITY') return `href="${github}/.github/blob/main/SECURITY.md"`;
      const ziel = seiten.find((t) => t.datei === quelle + '.md' && (!anker || t.key === anker));
      assert(ziel, 'Unbekannter Link ' + anker);
      return `href="${ziel.pfad}"`;
    })
    // Unterkapitel bekommen ihren Namen wie auf GitHub, und ein Verweis darauf führt auf die Seite, auf der sie jetzt stehen.
    .replace(/<h3>(.*?)<\/h3>/g, (_, t) => `<h3 id="${slug(t.replace(/<[^>]+>/g, ''))}">${t}</h3>`)
    .replace(/href="#([^"]+)"/g, (_, roh) => {
      const anker = decodeURIComponent(roh);
      const ziel = seiten.find((t) => [...t.md.matchAll(/^### (.+)$/gm)].some(([, u]) => slug(u) === anker));
      assert(ziel, 'Unbekannter Anker ' + anker);
      return `href="${ziel === s ? '' : ziel.pfad}#${anker}"`;
    })
    .replaceAll('<table>', '<div class="tabelle"><table>')
    .replaceAll('</table>', '</table></div>')
    // In einer schmalen Spalte bricht eine Adresse vor dem Rechnernamen und vor dem Port, nicht mittendrin.
    .replace(/<td><code>(https?:\/\/)([^:<]+)(:\d+)<\/code>/g, '<td><code>$1<wbr>$2<wbr>$3</code>');
}
const zusammenspiel = seiten.find((s) => s.id === 'zusammenspiel');
for (const b of beispiele) {
  const stelle = `<h3 id="${slug(b.titel)}">${b.titel}</h3>`;
  assert(zusammenspiel.html.includes(stelle), 'Unter „Wie die Apps zusammenarbeiten“ fehlt „' + b.titel + '“');
  zusammenspiel.html = zusammenspiel.html.replace(stelle, () => stelle + wegbild(b));
}
// Auf GitHub führt ein Link zum Schaubild, hier steht es selbst. Die Beschreibung für Vorleser kommt aus dem Profil.
// Gezeichnet sind beide Fassungen schon, stil.css zeigt die, die in die Spalte passt.
{
  const stelle = /<p><a href="[^"]*">Zum Schaubild<\/a><\/p>/;
  assert(stelle.test(zusammenspiel.html), 'Der Link „Zum Schaubild“ fehlt');
  const [, beschreibung] = lesen('../profile/README.md').match(/zusammenspiel-hell\.svg[^>]*? alt="([^"]+)"/);
  const bilder = ['breit', 'schmal'].map((n) => lesen(`schaubild-${n}.svg`).trim()).join('');
  zusammenspiel.html = zusammenspiel.html.replace(stelle, () => `<figure class="schaubild" role="img" aria-label="${beschreibung}">${bilder}</figure>`);
}
function kopf(doku) {
  return `<a class="skip" href="#inhalt">Zum Inhalt</a><header><div class="breite">
  <a class="logo" href="${web}/"><img width="148" height="36" src="/grafik/wortmarke-bryggers.svg" alt="Bryggers"></a>
  ${doku ? `<a class="dokumentation" href="/">Doku</a>` : ''}
  <nav aria-label="Hauptmenü"><a href="${web}/#apps">Apps</a><a class="gross" href="${web}/#zusammen">Zusammenspiel</a>
  ${doku ? '' : `<a href="${docs}/">Doku</a>`}<a href="${github}" aria-label="GitHub">${gitIcon}<span class="gross">GitHub</span></a></nav></div></header>`;
}
const fuss = `<footer><div class="breite"><span>Bryggers · Freie Software</span><a href="${web}/impressum/">Impressum</a><a href="${web}/datenschutz/">Datenschutz</a><a href="${docs}/hilfe/">Hilfe</a><a href="${github}/styleguide">Gestaltung</a><a href="/grafik/OFL.txt">Schriftlizenz</a><a href="/grafik/LOGOS.txt">Logos</a><a href="/grafik/AGPL.txt">AGPL</a></div></footer>`;
function unterseite(s, recht) {
  return `<main id="inhalt" class="breite recht"><article>
    <div class="pfad"><a href="/">Bryggers</a> <span>›</span> ${s.titel}</div>
    <h1>${s.titel}</h1>${s.html}
    ${recht ? '<p class="stand">Stand 30. Dezember 2026</p>' : ''}
  </article></main>`;
}
function start() {
  const [gross, ...klein] = beispiele;
  return `<main id="inhalt"><div class="blau"><div class="breite auftakt">
    <div><h1>Fünf Apps,<br>ein Haus.</h1>
    <p>Einkauf, Wartung, Alarme, Post und das Licht im Flur. Alle fünf Apps kannst du auf deinem eigenen Server betreiben.</p>
    <div class="wege"><a class="knopf" href="${docs}/">Welche App passt? ${pfeil}</a><a href="/einrichten/">${buch} Einrichten</a></div></div>
    <div class="garten" role="group" aria-label="Wähle eine App im Grundriss">
    <img class="haus" src="/grafik/haus.svg" alt="Grundriss mit Küche, Hauswirtschaftsraum, Bad, Wohnzimmer und Büro">
    ${apps.map((a) => `<a class="ort ${a.id}" href="${docs}/${a.id}/" title="${a.raum} · ${a.name}" aria-label="${a.raum} · ${a.name} · ${a.thema}">${symbol(a.id)}</a>`).join('')}
    </div>
  </div></div>
  <section id="apps" class="breite"><div class="zeile"><h2>Die Apps</h2><a href="${docs}/voraussetzungen/">Was du brauchst ${pfeil}</a></div>
    <div class="karten">${apps.map((a) => `<a class="karte" href="${docs}/${a.id}/"><div>${symbol(a.id)}<h3>${a.name}</h3>${pfeil}</div><strong>${a.thema}</strong><p>${a.beispiel}</p></a>`).join('')}</div>
  </section>
  <section id="zusammen" class="breite"><div class="zeile"><h2>Zusammenspiel</h2><a href="${docs}/zusammenspiel/">Einrichten ${pfeil}</a></div>
    <div class="beispiel">${lage(gross)}<p>${gross.text}</p>
      <ol>${gross.schritte.map(([id, was, text]) => `<li>${symbol(id)}<div><strong>${was}</strong><p>${text}</p></div></li>`).join('')}</ol></div>
    <div class="faelle">${klein.map((b) => `<div class="fall">${wegbild(b)}${lage(b)}<p>${b.text}</p></div>`).join('')}</div>
    <p class="gaeste">${Object.entries(fremd).map(([name, { bild, link }]) => `<a href="${link}">${bild}${name}</a>`).join(' und ')} spielen mit, gehören aber nicht zu Bryggers.</p>
  </section>
  <section class="breite schluss"><h2>Warum Bryggers?</h2><p>So heißt auf Dänisch der Hauswirtschaftsraum. Bei uns ist es der gemeinsame Name für die Apps. Du kannst mit einer anfangen und die anderen später verbinden. Ein zentrales Konto brauchst du dafür nicht.</p><a href="${docs}/verbinden/">So verbindest du die Apps ${pfeil}</a></section></main>`;
}
const reihe = (a) =>
  `<a class="wahl" href="/${a.id}/">${symbol(a.id)}<div><strong>${a.name}</strong><span>${a.zweck}</span></div>${pfeil}</a>`;
einstieg.html += `<div class="liste">${apps.map(reihe).join('')}</div><a class="knopf" href="/installation/">Mehrere Apps installieren ${pfeil}</a>`;
const installation = seiten.find((s) => s.id === 'installation');
const wofuer = {
  'home-assistant': 'Lies das vor dem ersten Schritt.',
  integrationen: 'Für Apps, die schon auf deinem Server laufen.',
  portainer: 'Das ersetzt die Befehle zum Anlegen und Starten.',
  proxmox: 'Was du vorher einschaltest.',
  'hus-verbinden': 'Nach dem ersten Start von Hus mit Docker.',
  heimnetz: 'Nur nötig, wenn eine App in Home Assistant die anderen sonst nicht erreicht.',
};
const punkte = (gruppe) =>
  seiten
    .filter((s) => s.gruppe === gruppe && s !== installation)
    .map((s) => `<li><a href="${s.pfad}">${s.titel}</a>${wofuer[s.id] ? '<br>' + wofuer[s.id] : ''}</li>`)
    .join('');
installation.html +=
  `<h2>Schritt für Schritt</h2><ol>${punkte('Installation')}</ol>` +
  `<h2>Je nach Aufbau</h2><ul>${punkte('Je nach Aufbau')}</ul>`;
const ergaenzung = {
  styr: '<p><a href="https://docs.sty.re/">Zur vollständigen Styr-Doku ↗</a></p>',
  hus: `<p><a href="/hus-verbinden/">Hus mit Home Assistant verbinden</a></p>
  <h2>Am Ende des Tages</h2><p>Ein Tipp auf „Ins Bett gehen“ genügt. Home Assistant schließt das Garagentor, verriegelt die Tür und löscht unten das Licht. Hus schaut nach, ob alles geklappt hat.</p>
  <h2>Im Vorbeigehen</h2>
  <p>Bei uns in der Küche hängt ein Monitor über der Tür zum Bryggers. Mit Absicht kein Touchscreen. Zum Schalten sind die Schalter an der Wand da und zur Not das Handy.</p>
  <p>Wer zu Hause ist und was die Kameras sehen, steht dort nicht. In der Küche steht auch mal Besuch.</p>
  <p>Es ist 17:10 Uhr. Ich will noch schnell Milch holen, bevor die Waschmaschine um 17:35 Uhr fertig ist. Auf dem Monitor zeigt Hus, dass Idas Fenster noch gekippt ist. Im Grundriss leuchtet Emils Zimmer gelb.</p>
  <div class="bildschirme">
    <img class="aufnahme" alt="Küchenmonitor um 17:10 Uhr. Idas Fenster ist seit 11:50 Uhr gekippt. Im oberen Grundriss brennt bei Emil Licht. Draußen 2 Grad, drinnen 22. 2,1 kW aus dem Netz. Biomüll in zwei Tagen, Spülmaschine bis 18:40 Uhr, Waschmaschine bis 17:35 Uhr, Kombi 540 km." src="/grafik/monitor.webp">
    <img class="aufnahme" alt="Echo Show im Flur um 17:10 Uhr. Unter „Fenster Ida schließen.“ steht „Emil · Licht an“. Unten zeigt „Licht oben · 1 an“, dass in einem Zimmer Licht brennt." src="/grafik/echo-show.webp">
  </div>
  <p>Der Echo Show 8 im Flur erinnert mich an beides. Um das Licht auszuschalten, tippe ich auf „Licht oben“ und dann auf „Emil“. Für Idas Fenster muss ich doch noch mal die Treppe hoch.</p>
  <p>Auf dem Echo läuft <a href="https://github.com/HuskerMinion/techo5">techo5</a>. Diese Ansicht gibt es nur in unserer Hus-Version.</p>`,
};
const einzel = apps.map((a) => ({
  pfad: '/' + a.id + '/',
  gruppe: 'Apps',
  id: a.id,
  kurz: a.name,
  titel: a.name,
  html: `<p>${a.beispiel} ${a.mehr}</p><div class="wege"><a class="knopf" href="${a.install}">${a.aktion} ↗</a><a href="${a.repo}">Quellcode ↗</a></div>
  <h2>Erste Probe</h2><p>${marked.parseInline(a.probe)}</p>
  <img class="aufnahme" alt="${a.alt}" src="/grafik/${a.id}.webp">
  ${ergaenzung[a.id] ?? ''}`,
}));
const alle = [...seiten, ...einzel];
const verweis = (s, richtung) => (s ? `<a href="${s.pfad}"><small>${richtung}</small>${s.kurz}</a>` : '');
function nachbarn(s) {
  if (daneben[s.id]) return daneben[s.id].map((id) => seiten.find((t) => t.id === id));
  if (s.gruppe === 'Apps') return [einstieg, seiten[1]];
  const n = weg.indexOf(s);
  return [weg[n - 1], weg[n + 1]];
}
function artikel(s) {
  const [davor, danach] = nachbarn(s);
  const nav = [...new Set(alle.map((t) => t.gruppe))]
    .map(
      (g) =>
        `<h2>${g}</h2>` +
        alle
          .filter((t) => t.gruppe === g)
          .map((t) => `<a href="${t.pfad}"${s === t ? ' aria-current="page"' : ''}>${t.kurz}</a>`)
          .join(''),
    )
    .join('');
  return `<main class="breite doku" id="inhalt"><aside>
    <button class="mobil" hidden aria-expanded="false" aria-controls="kapitel">Inhalt und Suche <span aria-hidden="true">⌄</span></button>
    <div id="kapitel"><div class="suche" hidden><label><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="m12 12 6 6"/></svg><input aria-label="Doku durchsuchen" type="search" placeholder="Doku durchsuchen"></label></div>
    <nav aria-label="Kapitel">${nav}</nav><div id="treffer" hidden aria-live="polite"></div></div></aside>
    <article><div class="pfad"><a href="/">Doku</a> <span>›</span> ${s.gruppe}</div>
    <h1>${s.gruppe === 'Apps' ? symbol(s.id) : ''}${s.titel}</h1>${s.html}
    <nav class="weiter" aria-label="Blättern">${verweis(davor, '← Zurück')}${verweis(danach, 'Weiter →')}</nav>
    ${s.datei ? `<a class="quelle" href="${github}/.github/blob/main/${s.datei}#${s.key}">Anleitung auf GitHub ↗</a>` : ''}</article></main>`;
}
rmSync(ziel, { recursive: true, force: true });
const downloads = process.env.BRYGGERS_PAKETE;
if (downloads) kopierePakete(downloads, join(ziel, 'brygge.rs/downloads'));
for (const domain of [web, docs]) {
  const doku = domain === docs;
  const ordner = doku ? 'docs.brygge.rs' : 'brygge.rs';
  const root = join(ziel, ordner);
  cpSync('grafik', join(root, 'grafik'), { recursive: true });
  const stil = lesen('stil.css');
  schreiben(join(root, 'stil.css'), stil);
  const datei = (url) =>
    join(
      ziel,
      url.origin === web ? 'brygge.rs' : 'docs.brygge.rs',
      url.pathname,
      url.pathname.endsWith('/') ? 'index.html' : '',
    );
  if (doku) {
    for (const name of [...apps.map((a) => a.id), 'monitor', 'echo-show'])
      cpSync('../profile/grafik/' + name + '.webp', join(root, 'grafik', name + '.webp'));
    const index = alle.map((s) => ({
      titel: s.titel,
      url: lokal ? s.pfad.slice(1) + 'index.html' : s.pfad,
      inhalt: s.kurz + ' ' + text(s.html),
    }));
    schreiben(join(root, 'doku.js'), 'const index = ' + JSON.stringify(index) + ';\n' + lesen('doku.js'));
  }
  const inhalt = doku
    ? alle
    : [
        {
          pfad: '/',
          titel: 'Fünf Apps, ein Haus',
          beschreibung:
            'Styr, Pleje, Vink, Kvit und Hus für deinen Haushalt. Alle fünf Apps kannst du selbst betreiben.',
        },
        { pfad: '/einrichten/', titel: 'Apps einrichten', html: einrichten({ apps, symbol, docs, downloads }) },
      ];
  const links = inhalt.map((s) => domain + s.pfad);
  schreiben(
    join(root, 'robots.txt'),
    beta ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\nSitemap: ' + domain + '/sitemap.xml\n',
  );
  schreiben(
    join(root, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${links.map((l) => '<url><loc>' + l + '</loc></url>').join('')}</urlset>`,
  );
  schreiben(
    join(root, 'llms.txt'),
    '# Bryggers\n\n' + inhalt.map((s) => '- [' + s.titel + '](' + domain + s.pfad + ')').join('\n') + '\n',
  );
  schreiben(
    join(root, 'llms-full.txt'),
    doku
      ? [
          lesen('../EINSTIEG.md'),
          lesen('../ZUSAMMEN.md'),
          ...einzel.map((s) => '# ' + s.titel + '\n\n' + text(s.html)),
        ].join('\n\n')
      : text(start() + inhalt.map((s) => s.html || '').join('')),
  );
  for (const s of [
    ...inhalt,
    ...(doku ? [] : rechtliches(docs)),
    { pfad: '/404.html', titel: 'Seite nicht gefunden', beschreibung: 'Diese Adresse gibt es nicht.' },
  ]) {
    const fehler = s.pfad === '/404.html';
    const name = s.titel + ' · Bryggers' + (doku ? ' Doku' : '');
    const kurz = s.beschreibung || text(s.html);
    const beschreibung = esc(kurz.length > 160 ? kurz.slice(0, 160).replace(/ [^ ]*$/, '') + '…' : kurz);
    const dateipfad = datei(new URL(s.pfad, domain));
    const body = fehler
      ? `<main id="inhalt" class="breite schluss"><h1>Seite nicht gefunden</h1><a href="/">Zur ${doku ? 'Doku' : 'Startseite'} →</a></main>`
      : doku
        ? artikel(s)
        : s.pfad === '/' ? start() : unterseite(s, !inhalt.includes(s));
    let html = `<!doctype html><html lang="de"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)}</title><meta name="description" content="${beschreibung}">
<meta property="og:title" content="${esc(name)}"><meta property="og:description" content="${beschreibung}">
<meta property="og:image" content="${domain}/grafik/teilen.png"><meta property="og:image:alt" content="Fünf Apps, ein Haus. Grundriss mit den fünf Bryggers-Symbolen.">
<meta property="og:url" content="${domain + s.pfad}"><meta property="og:locale" content="de_DE">
${beta || fehler || lokal ? '<meta name="robots" content="noindex,nofollow">' : `<link rel="canonical" href="${domain + s.pfad}">`}
<link rel="icon" href="/grafik/bryggers-rund.svg"><link rel="stylesheet" href="/stil.css">
${doku && !fehler ? '<script defer src="/doku.js"></script>' : ''}</head>
<body>${kopf(doku)}${body}${fuss}</body></html>`;
    if (lokal)
      html = html.replace(/(src|href)="([^"]+)"/g, (match, art, url) => {
        const u = new URL(url, domain + s.pfad);
        if (![web, docs].includes(u.origin) || url.startsWith('#')) return match;
        return art + '="' + relative(dirname(dateipfad), datei(u)) + u.hash + '"';
      });
    schreiben(dateipfad, lokal ? mitKontakt(html) : html);
  }
}
console.log(ziel + ': Startseite und ' + alle.length + ' Doku-Seiten');
