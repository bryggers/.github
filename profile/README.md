### godmorgen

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
    <td align="center" valign="top" width="150"><a href="https://github.com/sty-re/styr"><img src="grafik/symbol-styr.svg" width="72" alt="Styr"></a><br><b>Styr</b><br><sub>Einkauf, Vorrat, Essen</sub></td>
    <td align="center" valign="top" width="150"><a href="https://github.com/bryggers/pleje"><img src="grafik/symbol-pleje.svg" width="72" alt="Pleje"></a><br><b>Pleje</b><br><sub>Was im Haus dran ist</sub></td>
    <td align="center" valign="top" width="150"><a href="https://github.com/bryggers/vink"><img src="grafik/symbol-vink.svg" width="72" alt="Vink"></a><br><b>Vink</b><br><sub>Alarm</sub></td>
    <td align="center" valign="top" width="150"><a href="https://github.com/bryggers/klap"><img src="grafik/symbol-klap.svg" width="72" alt="Klap"></a><br><b>Klap</b><br><sub>Zeug aufs Flipdot</sub></td>
  </tr>
</table>

Auch die anderen Namen sind dänisch.

- **Styr** heißt Steuerung. Gemeint sind Essensplanung, Vorratshaltung sowie Rezepte samt Kochmodus.
- **Pleje** heißt Pflege. Gemeint sind Filter, Rauchmelder, Dachrinne und was man sonst gern vergisst.
- **Vink** heißt Wink oder Hinweis. Gemeint sind freundliche Hinweise, die so anfallen, damit man sie im Blick hat.
- **Klap** heißt Klappe. Davon hat unsere Flipdot-Tafel 1840 Stück.

Gebaut sind alle gleich, mit SvelteKit in Docker, Anmeldung per OpenID Connect und Metriken.
Auf iPhone und iPad liegen sie als Web-App auf dem Home-Bildschirm.

### Wie sie zusammenarbeiten

Drei Beispiele aus dem Alltag.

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

#### Und sonst

- Bleibt eine wichtige Wartung liegen, meldet sich Vink. Abhaken kann man sie gleich dort.
- Fehlt in den nächsten 30 Tagen ein Filter, steht er in Pleje unter „Bestellen“, mit Teilenummer und Link.
- In Home Assistant stehen Einkaufsliste, Essensplan, Wartung und Alarme als normale Entitäten, für Dashboards und Automationen.

Styr, Pleje und Vink laufen auch allein. Zum Verbinden trägt man Adresse und Schlüssel auf einer Seite ein, die andere kennt den Rest dann auch.

Klap steht daneben, weil es bisher nur mit Home Assistant spricht. Darüber schreibt es auf die Flipdot-Tafel, Ruhezeiten und Vorrang regelt die Integration [klap-homeassistant](https://github.com/bryggers/klap-homeassistant).

<p align="center">
  <picture>
    <source media="(min-width: 601px) and (prefers-color-scheme: dark)" srcset="grafik/zusammenspiel-dunkel.svg?v=4">
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="grafik/zusammenspiel-schmal-dunkel.svg?v=4">
    <source media="(max-width: 600px)" srcset="grafik/zusammenspiel-schmal-hell.svg?v=4">
    <img src="grafik/zusammenspiel-hell.svg?v=4" width="100%" alt="Home Assistant liefert Zähler und Batterien an Pleje, Listen an Styr und Alarme an Vink. Styr und Pleje teilen den Batterievorrat, Pleje meldet Überfälliges an Vink. Klap steht daneben und schreibt über Home Assistant auf die Tafel.">
  </picture>
</p>

### Voraussetzungen

| Vorhanden | Dann geht |
|---|---|
| nur Docker | Styr, Pleje und Vink |
| Home Assistant | Pleje mit Zählern, Batterien und Wetter, Vink mit Alarmen aus dem Haus, Klap mit einer Flipdot-Tafel und einem Anmeldedienst (OpenID Connect) |
| Prometheus, VictoriaMetrics oder Grafana | Vink mit allen Alarmen aus dem Monitoring |

Wie man sie installiert, steht im Repo der jeweiligen App. Für Home Assistant hat jede eine Integration: [Styr](https://github.com/sty-re/styr-homeassistant), [Pleje](https://github.com/bryggers/pleje-homeassistant), [Vink](https://github.com/bryggers/vink-homeassistant) und [Klap](https://github.com/bryggers/klap-homeassistant).

Fertige Produkte sind das nicht. Wir benutzen sie, und vielleicht kann jemand etwas davon gebrauchen.
Fehler und Wünsche gern als Issue im jeweiligen Repo. Die Apps und Integrationen stehen unter der AGPL-3.0, nur [klap-homeassistant](https://github.com/bryggers/klap-homeassistant) unter MIT.

<p align="center"><sub><a href="https://www.marienfeldt.net">marienfeldt.net</a> · gebaut mit Claude Code</sub></p>
