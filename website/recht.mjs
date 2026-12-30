import { existsSync, readFileSync } from 'node:fs';

const datei = new URL('./betreiber.lokal.json', import.meta.url);
const platzhalter = '<p class="status">Entwurf · Kontaktdaten noch nicht veröffentlicht</p>';

// Nur die Dateivorschau und der lokale Webserver ergänzen die privaten Angaben.
export function mitKontakt(html) {
  if (!html.includes(platzhalter) || !existsSync(datei)) return html;
  const daten = JSON.parse(readFileSync(datei, 'utf8'));
  const zeilen = ['name', 'strasse', 'ort', 'land'].map((feld) => {
    const wert = daten[feld]?.trim();
    if (!wert) throw new Error('Fehlendes Feld in betreiber.lokal.json – ' + feld);
    return wert.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  });
  const mail = daten.mail;
  if (typeof mail !== 'string' || !/^[\w.+-]+@[\w.-]+\.[a-z]+$/i.test(mail)) {
    throw new Error('Ungültige E-Mail-Adresse in betreiber.lokal.json');
  }
  const kontakt = `<address><strong>${zeilen[0]}</strong><br>${zeilen.slice(1).join('<br>')}
    <br><a href="mailto:${mail}">${mail}</a></address>`;
  return html.replace(platzhalter, () => kontakt);
}

export function rechtliches(docs) {
  return [
    {
      pfad: '/impressum/',
      titel: 'Impressum',
      beschreibung: 'Wer die Website und die Dokumentation von Bryggers betreibt und wie du Kontakt aufnehmen kannst.',
      html: `<p>Ich betreibe Bryggers als privates Softwareprojekt. Dieses Impressum gilt für brygge.rs, die Dokumentation und die zugehörigen Vorschauseiten.</p>
        <h2>Anbieter und Kontakt</h2>
        ${platzhalter}
        <p>Angaben nach § 18 Abs. 1 Medienstaatsvertrag.</p>
        <h2>Fragen zu den Apps</h2>
        <p>Für Fehler und Wünsche findest du in der <a href="${docs}/melden/">Doku die passende Anlaufstelle</a>. Die Beiträge auf GitHub sind öffentlich. Schick persönliche Fragen bitte per E-Mail und lass Zugangsdaten und private Belege weg.</p>
        <p><a href="/datenschutz/">Wie ich mit deinen Daten umgehe →</a></p>`,
    },
    {
      pfad: '/datenschutz/',
      titel: 'Datenschutz',
      beschreibung: 'Welche Daten beim Besuch von Bryggers, bei der Suche in der Doku und bei einer Kontaktaufnahme verarbeitet werden.',
      html: `<p>Diese Datenschutzerklärung gilt für brygge.rs, die Doku und die zugehörigen Vorschauseiten. Wenn du eine App selbst betreibst, bleiben deine Installation und diese Website voneinander getrennt. Beim Besuch dieser Seiten greife ich nicht auf deinen Haushalt zu.</p>
        <h2 id="verantwortlich">Verantwortlich für diese Seiten</h2>
        ${platzhalter}
        <h2>Wo die Website läuft</h2>
        <p>Ich betreibe den Webserver für Bryggers und die Doku selbst. Er steht in einem Rechenzentrum in Wolfsburg, Deutschland.</p>
        <h2>Wenn du eine Seite aufrufst</h2>
        <p>Damit dein Browser die Seite laden kann, wird zuerst der Domainname in eine Netzwerkadresse übersetzt. Dabei verarbeiten die beteiligten DNS-Dienste den angefragten Namen und technische Verbindungsdaten.</p>
        <p>Der Webserver braucht deine IP-Adresse und die angeforderte Adresse, um dir die Seite zu senden. Dein Browser kann außerdem Angaben zum Browsertyp und zur verweisenden Seite übermitteln.</p>
        <p>Bei direkten HTTPS-Aufrufen der Website, der Doku und der beiden Beta-Seiten führt der Webserver kein Zugriffsprotokoll. Bei einer Weiterleitung von HTTP auf HTTPS oder von www auf die Hauptadresse kann er die IP-Adresse, den Zeitpunkt, die Anfrage, den Antwortstatus, die übertragene Datenmenge, die Browserkennung und die Verweisadresse protokollieren.</p>
        <p>Bei technischen Fehlern können die IP-Adresse, der Zeitpunkt, die angefragte Adresse und die Fehlermeldung im Fehlerprotokoll stehen. Ich nutze die Protokolle, um Störungen zu beheben und den Server vor Missbrauch zu schützen.</p>
        <p>Der Server prüft täglich, ob er die Protokolldateien wechseln muss. Er bewahrt je Protokoll bis zu 14 ältere Dateien auf. Leere Dateien überspringt er. Die Aufbewahrung kann deshalb länger als 14 Tage dauern.</p>
        <p>Die Auslieferung der Seiten und der sichere, zuverlässige Betrieb sind meine berechtigten Interessen nach Art. 6 Abs. 1 Buchst. f DSGVO.</p>
        <h2>Suche, Cookies und Statistik</h2>
        <p>Die Doku durchsucht einen Index in deinem Browser. Deine Suchbegriffe bleiben auf deinem Gerät. Erst wenn du einen Treffer öffnest, ruft dein Browser die gewählte Seite ab. Mit „Kopieren“ schreibst du den angezeigten Befehl in deine Zwischenablage.</p>
        <p>Die Seiten laden Schrift, Bilder und Skripte vom eigenen Webserver. Sie setzen keine Cookies und verwenden weder Besuchertracking noch externe Analysedienste.</p>
        <h2>Wenn du mir schreibst</h2>
        <p>Du entscheidest, ob du mir schreibst. Für eine Antwort brauche ich eine erreichbare E-Mail-Adresse. Bitte lass echte Belege, Zugangsdaten und andere vertrauliche Angaben weg.</p>
        <p>Ich verarbeite deine E-Mail-Adresse, gegebenenfalls deinen Namen, den Betreff, den Nachrichtentext und mitgeschickte Anhänge. Den Mailserver für meine Kontaktadresse betreibt privat eine andere Person. Er und die beiden Ausweichserver stehen beim Hosting-Anbieter Hetzner in Deutschland und Finnland. Für die Zustellung verarbeiten die beteiligten Mailserver die Nachricht und technische Daten wie Absender, Empfänger und Zeitpunkt. Der Betreiber meines Mailservers kann bei der Administration technisch Zugriff auf gespeicherte Nachrichten haben.</p>
        <p>Mein berechtigtes Interesse ist, deine Anfrage zu bearbeiten und Rückfragen zu klären (Art. 6 Abs. 1 Buchst. f DSGVO). Ich lösche die Korrespondenz, sobald die Anfrage erledigt ist und ich sie für Rückfragen nicht mehr brauche. Gesetzliche Aufbewahrungspflichten bleiben davon unberührt.</p>
        <h2>Links und öffentliche Beiträge</h2>
        <p>Wenn du einem externen Link folgst, etwa zu GitHub, gelten dort die Datenschutzbestimmungen des jeweiligen Anbieters. Die Website bindet keine Inhalte von GitHub ein. Wenn du dort einen Fehler meldest, sind dein Profilname und dein Beitrag in öffentlichen Projekten für alle sichtbar. Verwende bitte erfundene Beispiele. Du kannst mir auch direkt schreiben.</p>
        <h2>Deine Rechte</h2>
        <p>Du kannst Auskunft über deine personenbezogenen Daten, Berichtigung, Löschung oder Einschränkung der Verarbeitung verlangen. Soweit die gesetzlichen Voraussetzungen erfüllt sind, hast du auch das Recht auf Datenübertragbarkeit. Es gibt keine automatisierten Entscheidungen oder Profilbildung.</p>
        <section class="widerspruch"><h2>Dein Widerspruchsrecht</h2>
        <p>Wenn ich Daten auf Grundlage berechtigter Interessen verarbeite, kannst du aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen (Art. 21 Abs. 1 DSGVO). Schreib mir dazu an die <a href="#verantwortlich">oben genannte Adresse</a>. Nach deinem Widerspruch verarbeite ich die betroffenen Daten nur weiter, wenn ich zwingende schutzwürdige Gründe nachweisen kann, die deine Interessen, Rechte und Freiheiten überwiegen, oder wenn ich die Daten benötige, um Rechtsansprüche geltend zu machen, auszuüben oder zu verteidigen.</p></section>
        <h2>Beschwerde</h2>
        <p>Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren, etwa an deinem Wohnort, deinem Arbeitsplatz oder am Ort des vermuteten Verstoßes. In Niedersachsen kannst du dich an den <a href="https://www.lfd.niedersachsen.de/beschwerde">Landesbeauftragten für den Datenschutz Niedersachsen</a> wenden.</p>`,
    },
  ];
}
