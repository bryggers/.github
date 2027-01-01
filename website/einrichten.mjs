import { createHash } from 'node:crypto';
import { lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';

const pakete = ['bryggers-linux-amd64.tar.gz', 'bryggers-linux-arm64.tar.gz', 'bryggers-quellcode.tar.gz'];

export function kopierePakete(quelle, ziel) {
  if (!isAbsolute(quelle)) throw Error('Setze BRYGGERS_PAKETE auf den absoluten Pfad zum Ausgabeordner.');
  const dateien = new Map();
  for (const name of [...pakete, 'SHA256SUMS']) {
    const pfad = join(quelle, name);
    const info = lstatSync(pfad, { throwIfNoEntry: false });
    if (!info?.isFile() || !info.size) throw Error('Datei fehlt oder ist keine reguläre, gefüllte Datei: ' + name);
    dateien.set(name, readFileSync(pfad));
  }
  const summen = pakete.map((name) => createHash('sha256').update(dateien.get(name)).digest('hex') + '  ' + name);
  if (dateien.get('SHA256SUMS').toString().trimEnd() !== summen.join('\n')) throw Error('Die Prüfsummen der Downloads stimmen nicht.');
  mkdirSync(ziel, { recursive: true });
  for (const [name, daten] of dateien) writeFileSync(join(ziel, name), daten);
}

const ha = {
  styr: ['caed59fb_styr', 'sty-re'],
  pleje: ['58ade7f9_pleje', 'bryggers'],
  hus: ['5b9ec76c_hus', 'bryggers'],
  vink: ['fd31855b_vink', 'bryggers'],
  kvit: ['8a37b347_kvit', 'bryggers'],
};
const download = (datei, titel) => `<a download href="/downloads/${datei}">${titel}</a>`;

export function einrichten({ apps, symbol, docs, downloads }) {
  const assistant = apps.map(({ id, name }) => {
    const [addon, org] = ha[id];
    const repo = encodeURIComponent(`https://github.com/${org}/${id}-homeassistant`);
    const ziel = `<a href="https://my.home-assistant.io/redirect/supervisor_addon/?addon=${addon}&amp;repository_url=${repo}">In Home Assistant öffnen</a>`;
    return `<div class="auswahl">${symbol(id)}<strong>${name}</strong>${ziel}</div>`;
  }).join('');
  const integrationen = apps.map(({ id, name }) => {
    const [, org] = ha[id];
    const ziel = `https://my.home-assistant.io/redirect/marketplace_repository/?owner=${org}&amp;repository=${id}-homeassistant&amp;category=integration`;
    return `<div class="auswahl">${symbol(id)}<strong>${name}</strong><a aria-label="${name} im Marketplace öffnen" href="${ziel}">Im Marketplace öffnen</a></div>`;
  }).join('');
  return `<p>Was hast du zu Hause? Wähle den Weg, der zu dir passt. Für Hus brauchst du Home Assistant, für Kvit Paperless-ngx.</p>
  <details><summary>Apps in Home Assistant OS installieren</summary>
    <p>Läuft deine App schon in Docker? <a href="#integrationen">Verbinde sie über die Integration.</a></p>
    <p>Wähle „In Home Assistant öffnen“. Bestätige die Adresse von Home Assistant, füge die Quelle hinzu und tippe auf „Installieren“.</p>
    ${assistant}
    <p>Bei Vink öffne zuerst „Konfiguration“. Lege einen Benutzernamen und ein Passwort mit mindestens zehn Zeichen fest. Tippe auf „Speichern“.</p>
    <p>Öffne „Info“ und tippe auf „Starten“, dann auf „Benutzeroberfläche öffnen“.</p>
    <p>Läuft Paperless-ngx auf demselben Gerät, findet Kvit die App selbst. Melde dich einmal als Paperless-Administrator an. Bestätige, dass Kvit ein Lesekonto einrichten und ihm alle bisherigen und neuen Belege freigeben darf. Tippe auf „Paperless verbinden“. Wähle dann „Kvit öffnen“ und melde dich mit deinem persönlichen Paperless-Konto an.</p>
    <p>Leere bei Vink nach der ersten Anmeldung das Passwortfeld unter „Konfiguration“. Speichere und bestätige „Neu starten“. Dein Konto bleibt erhalten. Für Alarme von Home Assistant brauchst du zusätzlich die <a href="https://github.com/bryggers/vink-homeassistant#install-the-integration">Integration Vink</a>.</p>
  </details>
  <details id="docker"><summary>Server oder NAS mit Docker</summary>
    <p>Die App läuft schon? <a href="#integrationen">Mit Home Assistant verbinden</a></p>
    ${downloads ? `<p>Lade den Assistenten für deinen Linux-Server herunter. Mit <code>uname -m</code> siehst du, welcher passt.</p>
    <ul><li>${download(pakete[0], 'Intel oder AMD (x86_64)')}</li><li>${download(pakete[1], 'ARM (aarch64)')}</li></ul>
    <p>${download('SHA256SUMS', 'SHA-256-Prüfsummen')} · ${download(pakete[2], 'Quellcode')}</p>
    <p>Der Assistent hat vollen Zugriff auf Docker. Prüfe den Download und entpacke ihn auf dem Server. Öffne dort ein Terminal im entpackten Ordner. Auf Debian 13 und Ubuntu 24.04 richtet dieser Befehl auch fehlendes Docker ein. Der Assistent startet bei jedem Neustart des Servers.</p>
    <pre><code>sudo ./starten zuhause</code></pre>
    <p>Öffne den privaten Link nur selbst in deinem vertrauten Heimnetz. Die Einrichtung läuft über HTTP. Auf einem NAS ohne systemd starte bei laufendem Docker <code>./einrichten -heimnetz</code> und lass das Terminal offen.</p>` : ''}
    <p><a href="${docs}/installation/">Mit Docker Compose einrichten</a>. Wähle die Apps, lege für jede einen Ordner an und starte sie zusammen. Für <a href="${docs}/portainer/">Portainer oder Dockge</a> gibt es eine eigene Anleitung.</p>
  </details>
  <details><summary>Docker-Apps mit Home Assistant verbinden</summary>
    <p id="integrationen">Deine App und ihre Daten bleiben auf dem Server. Installiere in Home Assistant nur die Integration.</p>
    <p>Wenn der Marketplace nach GitHub fragt, verbinde dein Konto. Öffne danach denselben Link erneut.</p>
    ${integrationen}
    <p>Gib in Home Assistant die Adresse der App ein und lass das Schlüsselfeld leer. Öffne den Link, vergleiche die Zahl und tippe in der App auf „Erlauben“. Bestätige in Home Assistant.</p>
    <p><a href="${docs}/integrationen/">Anleitung für alle fünf Apps</a></p>
  </details>
  `;
}
