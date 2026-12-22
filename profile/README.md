### Moin

> Das ist eine Vorschau. Hier wird gerade noch gebaut.

<img src="grafik/symbol-bryggers.svg" width="80" align="right" alt="">

*Bryggers* ist Dänisch und heißt Hauswirtschaftsraum. Hier liegen die Apps, die sich bei uns zu Hause um Wartung, Alarme und eine Flipdot-Tafel kümmern.
Einkauf, Vorrat und Essen macht [Styr](https://github.com/sty-re). Das hat seine eigene Org, gehört aber dazu.<br clear="right">

<h2 align="center">Vier Apps, ein Haus</h2>

<table align="center">
  <tr>
    <th colspan="3"><sub>arbeiten zusammen</sub></th>
    <th><sub>nebenan</sub></th>
  </tr>
  <tr>
    <td align="center" valign="top" width="150"><a href="https://github.com/sty-re/styr"><img src="grafik/symbol-styr.svg" width="72" alt=""></a><br><b>Styr</b><br><sub>Einkauf, Vorrat, Essen</sub></td>
    <td align="center" valign="top" width="150"><img src="grafik/symbol-pleje.svg" width="72" alt=""><br><b>Pleje</b><br><sub>Was im Haus dran ist</sub></td>
    <td align="center" valign="top" width="150"><img src="grafik/symbol-vink.svg" width="72" alt=""><br><b>Vink</b><br><sub>Alarm</sub></td>
    <td align="center" valign="top" width="150"><img src="grafik/symbol-klap.svg" width="72" alt=""><br><b>Klap</b><br><sub>Zeug aufs Flipdot</sub></td>
  </tr>
</table>

Auch die anderen Namen sind dänisch.

- **Styr** heißt Steuerung. *Have styr på noget* sagt man, wenn man etwas im Griff hat.
- **Pleje** heißt Pflege. Gemeint sind Filter, Rauchmelder, Dachrinne und was man sonst gern vergisst.
- **Vink** heißt Wink oder Hinweis.
- **Klap** heißt Klappe. Davon hat unsere Flipdot-Tafel 1840 Stück.

Gebaut sind alle gleich, mit SvelteKit in Docker, Anmeldung per OpenID Connect und Metriken.
Auf iPhone und iPad liegen sie als Web-App auf dem Home-Bildschirm.

### Wie sie zusammenarbeiten

Drei Beispiele aus dem Alltag.

#### Eine Batterie wird leer

1. Home Assistant merkt, dass der Fenstersensor im Bad schwach wird.
2. Vink meldet das aufs Handy.
3. In Pleje steht, welche Zelle hineingehört und ob in Styr noch eine im Vorrat ist. Wenn nicht, setzt ein Tipp sie auf die Einkaufsliste.
4. Nach dem Wechsel trägt Pleje das Datum ein, Styr hat eine Zelle weniger, und die Mitteilung verschwindet.

#### Die Kaffeemaschine will entkalkt werden

Die Maschine zählt mit, wie viele Getränke es bis zum Entkalken noch sind. Home Assistant liest das aus, und in Pleje steht dann „noch 34 Getränke“.
Ist sie dran, stehen die Schritte und der passende Entkalker gleich an der Aufgabe.
Danach springt der Zähler zurück. Pleje merkt das, hakt die Aufgabe ab und zieht den Entkalker vom Bestand ab.

#### Der erste Frost kommt

Der Außenwasserhahn muss zu, bevor es friert. Pleje liest die Wettervorhersage aus Home Assistant und zieht die Aufgabe vor, sobald in den nächsten Tagen Frost angesagt ist.
Die Pyrolyse im Backofen macht es umgekehrt. Sie wartet auf einen sonnigen Tag, weil dann genug Strom vom Dach kommt.

#### Und sonst

- Bleibt eine wichtige Wartung liegen, meldet sich Vink.
- Fehlt in den nächsten 30 Tagen ein Filter, steht er in Pleje unter „Bestellen“, mit Teilenummer und Link.
- In Home Assistant stehen Einkaufsliste und Essensplan als normale Entitäten, für Dashboards und Automationen.

Styr und Pleje verbindet man nur auf einer Seite, mit Adresse und Schlüssel. Die andere App kennt den Rest dann auch. Jede läuft aber auch allein.

Klap steht daneben, weil es bisher nur mit Home Assistant spricht. Darüber schreibt es auf die Flipdot-Tafel, Ruhezeiten und Vorrang regelt die Integration [klap-homeassistant](https://github.com/bryggers/klap-homeassistant).
Geplant ist, dass Vink und Styr auch auf die Tafel schreiben, Alarme und den Küchentimer.

<p align="center">
  <picture>
    <source media="(min-width: 601px) and (prefers-color-scheme: dark)" srcset="grafik/zusammenspiel-dunkel.svg?v=3">
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="grafik/zusammenspiel-schmal-dunkel.svg?v=3">
    <source media="(max-width: 600px)" srcset="grafik/zusammenspiel-schmal-hell.svg?v=3">
    <img src="grafik/zusammenspiel-hell.svg?v=3" width="100%" alt="Home Assistant liefert Zähler und Batterien an Pleje, Listen an Styr und Alarme an Vink. Styr und Pleje teilen den Batterievorrat, Pleje meldet Überfälliges an Vink. Klap steht daneben und schreibt über Home Assistant auf die Tafel.">
  </picture>
</p>

### Voraussetzungen

| Vorhanden | Dann geht |
|---|---|
| Home Assistant | Styr und Pleje, dazu Klap mit einer Flipdot-Tafel |
| vmalert oder Alertmanager | Vink mit allen Alarmen aus dem Monitoring |
| nur Docker | Styr |

Styr kann man schon installieren, die Integration für die Flipdot-Tafel auch. Pleje, Vink und Klap laufen bei uns, ihr Quellcode ist noch nicht öffentlich.

Fertige Produkte sind das nicht. Wir benutzen sie, und vielleicht kann jemand etwas davon gebrauchen.

<p align="center"><sub><a href="https://www.marienfeldt.net">marienfeldt.net</a> · gebaut mit Claude Code</sub></p>
