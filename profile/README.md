<p align="center">
  <picture>
    <source media="(max-width: 1011px) and (prefers-color-scheme: dark)" srcset="grafik/geschenk-schmal-dunkel.svg?v=2" width="480">
    <source media="(max-width: 1011px)" srcset="grafik/geschenk-schmal-hell.svg?v=2" width="480">
    <source media="(prefers-color-scheme: dark)" srcset="grafik/geschenk-dunkel.svg?v=2">
    <img src="grafik/geschenk-hell.svg?v=2" width="100%" alt="Ein eingepacktes Geschenk mit roter Schleife. Auf dem Papier die Zeichen von Styr, Pleje, Vink, Hus und Kvit, auf dem Anhänger steht: Für uns, Weihnachten 2026.">
  </picture>
</p>

### godmorgen

Das hier ist das Konzept eines Mannes, der ernsthaft versucht, sich zu Hause besser einzubringen, und das auf seine Art.

Der Mann bin ich. Ich bin kein Entwickler, aber KI hat es mir ermöglicht, so etwas zu bauen.

Ich hoffe, dass es für mich und uns funktioniert. Frohe Weihnachten.<br>
<sub>Stand 24. Dezember 2026</sub>

<img src="grafik/symbol-bryggers.svg" width="80" align="right" alt="">

*Bryggers* ist Dänisch und heißt Hauswirtschaftsraum. Hier kümmern sich Pleje und Vink um Wartung und Alarme. Mit Hus schalten wir das Licht und sehen, welche Türen noch offen stehen. Kvit passt auf, dass keine Rechnung liegen bleibt.
Einkauf, Vorrat und Essen macht [Styr](https://github.com/sty-re). Das hat seine eigene Org, gehört aber dazu.<br clear="right">

<h2 align="center">Fünf Apps, ein Haus</h2>

<table align="center">
  <tr>
    <th colspan="6"><sub>arbeiten zusammen</sub></th>
  </tr>
  <tr>
    <td colspan="2" align="center" valign="top" width="150"><a href="https://github.com/sty-re/styr"><picture><source media="(max-width: 600px)" srcset="grafik/symbol-styr.svg" width="36"><img src="grafik/symbol-styr.svg" width="72" alt="Styr"></picture></a><br><b>Styr</b><br><sub>Einkauf, Vorrat, Essen</sub></td>
    <td colspan="2" align="center" valign="top" width="150"><a href="https://github.com/bryggers/pleje"><picture><source media="(max-width: 600px)" srcset="grafik/symbol-pleje.svg" width="36"><img src="grafik/symbol-pleje.svg" width="72" alt="Pleje"></picture></a><br><b>Pleje</b><br><sub>Wartung, Filter, Batterien</sub></td>
    <td colspan="2" align="center" valign="top" width="150"><a href="https://github.com/bryggers/vink"><picture><source media="(max-width: 600px)" srcset="grafik/symbol-vink.svg" width="36"><img src="grafik/symbol-vink.svg" width="72" alt="Vink"></picture></a><br><b>Vink</b><br><sub>Alarme, Verlauf, Ruhe</sub></td>
  </tr>
  <tr>
    <th colspan="6"><sub>im Bau</sub></th>
  </tr>
  <tr>
    <td colspan="3" align="center" valign="top" width="225"><a href="#hus-ist-noch-im-bau"><picture><source media="(max-width: 600px)" srcset="grafik/symbol-hus.svg" width="36"><img src="grafik/symbol-hus.svg" width="72" alt="Hus"></picture></a><br><b>Hus</b><br><sub>Licht, Türen, Strom</sub></td>
    <td colspan="3" align="center" valign="top" width="225"><a href="#kvit-ist-auch-noch-im-bau"><picture><source media="(max-width: 600px)" srcset="grafik/symbol-kvit.svg" width="36"><img src="grafik/symbol-kvit.svg" width="72" alt="Kvit"></picture></a><br><b>Kvit</b><br><sub>Post, Rechnungen, Fristen</sub></td>
  </tr>
</table>

Auch die anderen Namen sind dänisch.

- **Styr** heißt Steuerung. Gemeint sind Essensplanung, Vorratshaltung sowie Rezepte samt Kochmodus.
- **Pleje** heißt Pflege. Gemeint sind Filter, Rauchmelder, Dachrinne und was man sonst gern vergisst.
- **Vink** heißt Wink oder Hinweis. Gemeint sind freundliche Hinweise, die so anfallen, damit man sie im Blick hat.
- **Hus** heißt Haus, auf Platt genauso. Gemeint sind Licht, Rollläden, Türen und Strom.
- **Kvit** heißt quitt. Gemeint sind Rechnungen und Briefe mit Frist, damit am Ende nichts offen bleibt.

Gebaut sind alle gleich, mit SvelteKit in Docker, Anmeldung per OpenID Connect und Metriken.
Auf iPhone und iPad liegen sie als Web-App auf dem Home-Bildschirm.

### Wie sie zusammenarbeiten

Vier Beispiele aus dem Alltag.

#### Eine Batterie wird leer

1. Home Assistant merkt, dass der Fenstersensor im Bad schwach wird.
2. Vink meldet das aufs Handy. In der Mitteilung steht gleich, welche Zelle hineingehört und ob noch eine da ist. Den Typ kennt Pleje, den Vorrat Styr.
3. Ist keine mehr da, setzt ein Tipp sie in Styr auf die Einkaufsliste.
4. Nach dem Wechsel tippt man auf „Batterie gewechselt“. Pleje trägt es ein, Styr hat eine Zelle weniger, und Vink gibt Ruhe.

#### Die Kaffeemaschine will entkalkt werden

Die Maschine zählt mit, wie viele Getränke es bis zum Entkalken noch sind. Home Assistant liest das aus, und in Pleje steht dann „noch 34 Getränke“.
Ist sie dran, stehen die Schritte und der passende Entkalker gleich an der Aufgabe.
Danach springt der Zähler zurück. Pleje merkt das, hakt die Aufgabe ab und zieht den Entkalker vom Bestand ab.

#### Der erste Frost kommt

Der Außenwasserhahn muss zu, bevor es friert. Pleje liest die Wettervorhersage aus Home Assistant und zieht die Aufgabe vor, sobald in den nächsten Tagen Frost angesagt ist.
Die Pyrolyse im Backofen macht es umgekehrt. Sie wartet auf einen sonnigen Tag, weil dann genug Strom vom Dach kommt.

#### Die Spülmaschinentabs gehen zur Neige

Nach jedem Spülgang zählt Pleje einen Tab weniger. Den Zähler liefert Home Assistant. Sind nur noch fünf Tabs da, erinnert Pleje ans Nachkaufen. Ab wie vielen, legt man selbst fest. Ein Tipp in Pleje setzt die Tabs in Styr auf die Einkaufsliste.

#### Und sonst

- Bleibt eine wichtige Wartung liegen, meldet sich Vink. Abhaken kann man sie gleich dort.
- Fehlt in den nächsten 30 Tagen ein Filter, steht er in Pleje unter „Bestellen“, mit Teilenummer und Link.
- In Home Assistant stehen Einkaufsliste, Essensplan, Wartung und Alarme als normale Entitäten, für Dashboards und Automationen.

Styr, Pleje und Vink laufen auch allein. Zum Verbinden trägt man Adresse und Schlüssel auf einer Seite ein, die andere kennt den Rest dann auch.

<p align="center">
  <picture>
    <source media="(min-width: 601px) and (prefers-color-scheme: dark)" srcset="grafik/zusammenspiel-dunkel.svg?v=9">
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="grafik/zusammenspiel-schmal-dunkel.svg?v=9">
    <source media="(max-width: 600px)" srcset="grafik/zusammenspiel-schmal-hell.svg?v=9">
    <img src="grafik/zusammenspiel-hell.svg?v=9" width="100%" alt="Home Assistant tauscht mit Styr Liste und Essensplan aus, mit Pleje Zähler und Aufgaben, mit Vink Alarme. Hus zeigt und schaltet die Geräte aus Home Assistant. Kvit holt Belege aus Paperless-ngx und trägt Betrag und Frist dort ein. Styr und Pleje teilen sich Batterien und Fälliges, Pleje und Vink Batterien und Überfälliges. Alle fünf schicken Metriken an VictoriaMetrics oder Prometheus. Pleje holt sich dort alte Zählerstände, Vink die Kurve zum Alarm, Hus die Stromkurven. Alarme von dort laufen über Alertmanager zu Vink, und Vink schaltet dort stumm.">
  </picture>
</p>

### Was man braucht

Für Styr, Pleje und Vink reicht Docker. Hus braucht außerdem Home Assistant, Kvit braucht Paperless-ngx.

| Vorhanden | Dann geht |
|---|---|
| nur Docker | Styr, Pleje und Vink |
| Home Assistant | Pleje mit Zählern, Batterien und Wetter, Vink mit Alarmen aus dem Haus, Hus zum Schalten |
| Alertmanager | Vink mit allen Alarmen aus dem Monitoring |
| Paperless-ngx | Kvit mit Rechnungen, Briefen und Fristen |

Nicht nötig, aber sinnvoll:

- Home Assistant kann seine Messwerte auch nach VictoriaMetrics schreiben. Das macht die Integration [InfluxDB](https://www.home-assistant.io/integrations/influxdb/), VictoriaMetrics [versteht das Format](https://docs.victoriametrics.com/victoriametrics/integrations/influxdb/). Erst damit findet Pleje dort alte Zählerstände, und Regeln gehen auch. Unsere merkt, wenn der Gefrierschrank im Bryggers mehr Strom zieht als sonst.
- [Grafana](https://grafana.com/oss/grafana/) macht aus den Werten Kurven. Unseres weiß, wie viel Kaffee wir trinken.
- Mit einem Schlüssel für die [Claude-API](https://platform.claude.com) liest Kvit Betrag, Frist und Bankverbindung. Der Text geht dafür an Anthropic. Dokumenttypen wie die Lohnabrechnung kann man ausnehmen. Ohne Schlüssel steht an Rechnungen meist nur „Bitte ansehen“.

Wie man sie installiert, steht im Repo der jeweiligen App. Für Home Assistant haben [Styr](https://github.com/sty-re/styr-homeassistant), [Pleje](https://github.com/bryggers/pleje-homeassistant) und [Vink](https://github.com/bryggers/vink-homeassistant) je eine Integration.

Fertige Produkte sind das nicht. Wir benutzen sie, und vielleicht kann jemand etwas davon gebrauchen.
Fehler und Wünsche gern als Issue im jeweiligen Repo. Alles steht unter der AGPL-3.0.

### Hus ist noch im Bau

<picture>
  <source media="(max-width: 1011px) and (prefers-color-scheme: dark)" srcset="grafik/hus-dunkel.png" width="620">
  <source media="(max-width: 1011px)" srcset="grafik/hus-hell.png" width="620">
  <source media="(prefers-color-scheme: dark)" srcset="grafik/hus-dunkel.png" width="340">
  <img src="grafik/hus-hell.png" width="340" align="right" alt="Grundriss vom Erdgeschoss mit Möbeln. In Wohnzimmer, Küche und Flur brennt Licht, die Terrassentür steht offen, die Waschmaschine läuft, und der Backofen glüht.">
</picture>

Hus zeigt das Haus als Grundriss, Etage für Etage. Im Wohnzimmer brennt noch Licht, die Rollläden sind zum Teil unten, und die Terrassentür steht offen. Im HWR läuft die Waschmaschine, in der Küche glüht der Backofen. Ein Tipp aufs Zimmer zeigt die Schalter für Licht und Rollläden.

Abends reicht ein Tipp auf „Ins Bett gehen“. Home Assistant macht das Garagentor zu, schließt ab und löscht unten das Licht. Hus prüft hinterher, ob das alles geklappt hat.

Bei uns läuft es schon, fertig ist es nicht. Das Repo ist noch nicht öffentlich, und das Haus im Bild ist erfunden.<br clear="right">

#### Was es heute schon kann

- Im Plan leuchtet jede Lampe dort, wo sie hängt. Wände halten das Licht auf, durch offene Türen scheint es nach nebenan.
- Steht die Terrassentür offen, bleibt der Rollladen davor oben. So sperrt sich keiner aus.
- Schloss und Garagentor öffnen nur mit Face ID. Schließen geht ohne.
- Kameras gibt es live, aber nur für Erwachsene. Kinder schalten Licht, Rollläden und Szenen, sonst nichts.
- Auf der Startseite steht, wer da ist. Sind alle weg, steht dort, ob abgeschlossen ist und ob der Backofen noch heizt.
- Die Stromkurve mittelt nicht, sonst ginge der Wasserkocher unter. Darunter steht, welches Gerät wann lief.
- Fällt der Strom aus, sagt Hus, um wie viel Uhr es selbst ausgeht. Dafür braucht es eine USV.
- Für den Apple TV gibt es eine Fernbedienung, mit Wischen, Apps und Tastatur.
- Den Grundriss rät Hus aus den Räumen in Home Assistant. Mit den Maßen aus dem Bauplan wird es das eigene Haus.

### Kvit ist auch noch im Bau

<picture>
  <source media="(max-width: 1011px) and (prefers-color-scheme: dark)" srcset="grafik/kvit-dunkel.png" width="620">
  <source media="(max-width: 1011px)" srcset="grafik/kvit-hell.png" width="620">
  <source media="(prefers-color-scheme: dark)" srcset="grafik/kvit-dunkel.png" width="340">
  <img src="grafik/kvit-hell.png" width="340" align="right" alt="Eine Rechnung vom Schornsteinfeger in Kvit. Rechnungsnummer, Betrag und Frist sind gelb markiert, darunter die Knöpfe „Überwiesen“ und „GiroCode“.">
</picture>

Kvit gehört zu [Paperless-ngx](https://github.com/paperless-ngx/paperless-ngx), dem Archiv für Post und Belege. Es meldet jedes neue Dokument aufs Handy und merkt sich, was noch zu überweisen oder zu beantworten ist.

Der Schornsteinfeger war da, seine Rechnung kommt per Mail. Kurz darauf steht auf dem Handy „Schornsteinfeger Voß: 68,40&nbsp;€“ und darunter, bis wann. Ein Tipp zeigt die Rechnung mit den wichtigen Stellen in Gelb, dazu IBAN, Betrag und Zweck zum Kopieren. Wer überwiesen hat, hakt sie ab, und der andere erfährt es auch.

Selbst überweist Kvit nichts, und Zugang zu einem Konto hat es auch nicht.

Bei uns läuft es schon, fertig ist es nicht. Das Repo ist noch nicht öffentlich, und den Schornsteinfeger im Bild gibt es nicht.<br clear="right">

#### Was Kvit heute schon kann

- Es erinnert drei Tage vor der Frist, am Tag davor und noch einmal, wenn sie vorbei ist.
- Kommt dieselbe Rechnung per Mail und mit der Post, steht sie nur einmal da.
- Hat ein Absender plötzlich eine andere IBAN, sagt Kvit das dazu.
- Geraten wird nicht. Ist unklar, ob oder wie viel zu zahlen ist, heißt es „Bitte ansehen“.
- Gehört ein Dokument in Paperless einer Person, sieht es auch in Kvit nur sie.
- Wer zwanzig Briefe auf einmal scannt, bekommt eine einzige Mitteilung.

<p align="center"><sub><a href="https://www.marienfeldt.net">marienfeldt.net</a> · gebaut mit Claude Code</sub></p>
