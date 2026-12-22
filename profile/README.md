### godmorgen

<img src="grafik/symbol-bryggers.svg" width="80" align="right" alt="">

*Bryggers* ist Dänisch und heißt Hauswirtschaftsraum. Hier liegen die Apps, die sich bei uns zu Hause um Wartung und Alarme kümmern.
Einkauf, Vorrat und Essen macht [Styr](https://github.com/sty-re). Das hat seine eigene Org, gehört aber dazu.<br clear="right">

<h2 align="center">Drei Apps, ein Haus</h2>

<table align="center">
  <tr>
    <td align="center" valign="top" width="150"><a href="https://github.com/sty-re/styr"><img src="grafik/symbol-styr.svg" width="72" alt="Styr"></a><br><b>Styr</b><br><sub>Einkauf, Vorrat, Essen</sub></td>
    <td align="center" valign="top" width="150"><a href="https://github.com/bryggers/pleje"><img src="grafik/symbol-pleje.svg" width="72" alt="Pleje"></a><br><b>Pleje</b><br><sub>Was im Haus dran ist</sub></td>
    <td align="center" valign="top" width="150"><a href="https://github.com/bryggers/vink"><img src="grafik/symbol-vink.svg" width="72" alt="Vink"></a><br><b>Vink</b><br><sub>Alarm</sub></td>
  </tr>
</table>

Auch die anderen Namen sind dänisch.

- **Styr** heißt Steuerung. Gemeint sind Essensplanung, Vorratshaltung sowie Rezepte samt Kochmodus.
- **Pleje** heißt Pflege. Gemeint sind Filter, Rauchmelder, Dachrinne und was man sonst gern vergisst.
- **Vink** heißt Wink oder Hinweis. Gemeint sind freundliche Hinweise, die so anfallen, damit man sie im Blick hat.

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

<p align="center">
  <picture>
    <source media="(min-width: 601px) and (prefers-color-scheme: dark)" srcset="grafik/zusammenspiel-dunkel.svg?v=6">
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="grafik/zusammenspiel-schmal-dunkel.svg?v=6">
    <source media="(max-width: 600px)" srcset="grafik/zusammenspiel-schmal-hell.svg?v=6">
    <img src="grafik/zusammenspiel-hell.svg?v=6" width="100%" alt="Home Assistant tauscht mit Styr Liste und Essensplan aus, mit Pleje Zähler und Aufgaben, mit Vink Alarme. Styr und Pleje teilen sich Batterien und Fälliges, Pleje und Vink Batterien und Überfälliges. Alle drei schicken Metriken an VictoriaMetrics oder Prometheus. Pleje holt sich dort alte Zählerstände, Vink die Kurve zum Alarm. Alarme von dort laufen über Alertmanager zu Vink, und Vink schaltet dort stumm.">
  </picture>
</p>

### Was man braucht

Pflicht ist nur Docker. Der Rest kommt dazu, wenn er schon da ist.

| Vorhanden | Dann geht |
|---|---|
| nur Docker | Styr, Pleje und Vink |
| Home Assistant | Pleje mit Zählern, Batterien und Wetter, Vink mit Alarmen aus dem Haus |
| Alertmanager | Vink mit allen Alarmen aus dem Monitoring |

Nicht nötig, aber sinnvoll:

- Home Assistant kann seine Messwerte auch nach VictoriaMetrics schreiben. Das macht die Integration [InfluxDB](https://www.home-assistant.io/integrations/influxdb/), VictoriaMetrics [versteht das Format](https://docs.victoriametrics.com/victoriametrics/integrations/influxdb/). Erst damit findet Pleje dort alte Zählerstände, und Regeln gehen auch. Unsere merkt, wenn der Gefrierschrank im Bryggers mehr Strom zieht als sonst.
- [Grafana](https://grafana.com/oss/grafana/) macht aus den Werten Kurven. Unseres weiß, wie viel Kaffee wir trinken.

Wie man sie installiert, steht im Repo der jeweiligen App. Für Home Assistant hat jede eine Integration: [Styr](https://github.com/sty-re/styr-homeassistant), [Pleje](https://github.com/bryggers/pleje-homeassistant) und [Vink](https://github.com/bryggers/vink-homeassistant).

Fertige Produkte sind das nicht. Wir benutzen sie, und vielleicht kann jemand etwas davon gebrauchen.
Fehler und Wünsche gern als Issue im jeweiligen Repo. Alles steht unter der AGPL-3.0.

<p align="center"><sub><a href="https://www.marienfeldt.net">marienfeldt.net</a> · gebaut mit Claude Code</sub></p>
