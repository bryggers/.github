<p align="center">
  <picture>
    <source media="(max-width: 1011px)" srcset="grafik/haus-schmal.webp">
    <img src="grafik/haus-breit.webp" width="100%" alt="Bryggers sagt godmorgen. Fünf Apps, ein Haus. Ein gezeichneter Grundriss in der Morgensonne, in jedem Zimmer wohnt eine App: Styr in der Küche, Pleje in der Waschküche, Vink im Bad, Hus im Wohnzimmer und Kvit im Büro.">
  </picture>
</p>

<picture>
  <source media="(max-width: 1011px)" srcset="grafik/namen.webp" width="620">
  <img src="grafik/namen.webp" width="340" align="right" alt="Fünf dänische Namen. Styr heißt Steuerung: Einkauf, Vorrat, Essen. Pleje heißt Pflege: Wartung, Filter, Batterien. Vink heißt Wink: Alarme, Verlauf, Ruhe. Hus heißt Haus: Licht, Türen, Strom. Kvit heißt quitt: Post, Rechnungen, Fristen.">
</picture>

*Bryggers* ist Dänisch und heißt Hauswirtschaftsraum. So heißt auch, was ich gebaut habe: fünf Apps, ein Haus. Damit will ich mich zu Hause besser einbringen, auf meine Art.

Ich bin kein Entwickler. Die Apps habe ich mit KI gebaut.

[Styr](#keine-mehr-im-vorrat), [Pleje](#gewechselt-und-jetzt), [Vink](#eine-batterie-wird-leer), [Kvit](#der-schornsteinfeger-war-da) und [Hus](#unten-brennt-noch-licht) kann jeder benutzen.

[brygge.rs](https://brygge.rs/) · [Welche App brauche ich?](https://github.com/bryggers/.github/blob/main/EINSTIEG.md) · [Fünf Apps auf einem Rechner installieren](https://github.com/bryggers/.github/blob/main/ZUSAMMEN.md)<br clear="right">

### Eine Batterie wird leer

<picture>
  <source media="(max-width: 1011px)" srcset="grafik/vink.webp" width="620">
  <img src="grafik/vink.webp" width="340" align="right" alt="Vink warnt: Batterie schwach, Fensterkontakt Bad, noch 6 %. Zelle CR2032, Vorrat keine.">
</picture>

Der Fensterkontakt im Bad hat noch 6&nbsp;%. Home Assistant merkt das, und **Vink** meldet es aufs Handy. Gleich dabei steht, welche Zelle hineingehört und ob noch eine da ist. Den Typ kennt Pleje, den Vorrat Styr.

Selbst prüft Vink nichts. Das machen Home Assistant, Prometheus, Grafana oder ein eigenes Skript. Mit Nachtruhe weckt nur, was kritisch ist.

Repo: [vink](https://github.com/bryggers/vink) · für Home Assistant: [vink-homeassistant](https://github.com/bryggers/vink-homeassistant)<br clear="right">

### Keine mehr im Vorrat

<picture>
  <source media="(max-width: 1011px)" srcset="grafik/styr.webp" width="620">
  <img src="grafik/styr.webp" width="340" align="right" alt="Einkaufsliste in Styr: Mineralwasser, Batterien CR2032, Spülmittel.">
</picture>

Ein Tipp in Vink, und die Batterie steht in **Styr** auf der Einkaufsliste, zwischen Wasser und Spülmittel. Wer im Laden abhakt, hakt für alle ab.

Styr führt auch den Vorrat, den Essensplan und die Rezepte. Es zeigt, was sich mit dem Vorrat kochen lässt, und hat einen Kochmodus mit Timern.

Styr hat seine eigene Org, gehört aber dazu.

Repo: [styr](https://github.com/sty-re/styr) · für Home Assistant: [styr-homeassistant](https://github.com/sty-re/styr-homeassistant)<br clear="right">

### Gewechselt. Und jetzt?

<picture>
  <source media="(max-width: 1011px)" srcset="grafik/pleje.webp" width="620">
  <img src="grafik/pleje.webp" width="340" align="right" alt="Pleje: Filter tauschen, seit 5 Tagen überfällig. Außenwasserhahn abdrehen bis Mittwoch, Frost ab Donnerstag.">
</picture>

Nach dem Wechsel tippt man auf „Batterie gewechselt“. **Pleje** trägt es ein, Styr hat eine Zelle weniger, und Vink gibt Ruhe.

Pleje denkt auch an Filter, Rauchmelder, Dachrinne und was man sonst gern vergisst. Den Außenwasserhahn zieht es vor, sobald Frost angesagt ist. Die Pyrolyse im Backofen wartet dagegen auf einen sonnigen Tag, weil dann genug Strom vom Dach kommt.

Repo: [pleje](https://github.com/bryggers/pleje) · für Home Assistant: [pleje-homeassistant](https://github.com/bryggers/pleje-homeassistant)<br clear="right">

### Der Schornsteinfeger war da

<picture>
  <source media="(max-width: 1011px)" srcset="grafik/kvit.webp" width="620">
  <img src="grafik/kvit.webp" width="340" align="right" alt="Eine Rechnung vom Schornsteinfeger in Kvit, zu zahlen bis 15. Januar. Rechnungsnummer, Betrag und Frist sind gelb markiert, darunter die Knöpfe „Überwiesen“ und „GiroCode“.">
</picture>

Seine Rechnung kommt per Mail. Kurz darauf meldet **Kvit** aufs Handy „Schornsteinfeger Voß: 68,40&nbsp;€“ und darunter, bis wann. Ein Tipp zeigt die Rechnung mit den wichtigen Stellen in Gelb, dazu IBAN, Betrag und Zweck zum Kopieren.

Wer überwiesen hat, hakt sie ab, und der andere erfährt es auch. Selbst überweist Kvit nichts, und Zugang zu einem Konto hat es auch nicht.

Repo: [kvit](https://github.com/bryggers/kvit) · für Home Assistant: [kvit-homeassistant](https://github.com/bryggers/kvit-homeassistant)

<details>
<summary>Was Kvit noch kann</summary>

- Es erinnert drei Tage vor der Frist, am Tag davor und noch einmal, wenn sie vorbei ist.
- Kommt dieselbe Rechnung per Mail und mit der Post, steht sie nur einmal da.
- Hat ein Absender plötzlich eine andere IBAN, sagt Kvit das dazu.
- Geraten wird nicht. Ist unklar, ob oder wie viel zu zahlen ist, heißt es „Bitte ansehen“.
- Gehört ein Dokument in Paperless einer Person, sieht es auch in Kvit nur sie.
- Wer zwanzig Briefe auf einmal scannt, bekommt eine einzige Mitteilung.

</details>
<br clear="right">

### Unten brennt noch Licht

<picture>
  <source media="(max-width: 1011px)" srcset="grafik/hus.webp" width="620">
  <img src="grafik/hus.webp" width="340" align="right" alt="Grundriss vom Erdgeschoss am Abend in Hus. Im Wohnzimmer und im Flur leuchten Lampen gelb, der Fernseher bläulich. Küche, Gäste-WC und HWR sind dunkel.">
</picture>

**Hus** zeigt das Haus als Grundriss. Jede Lampe leuchtet dort, wo sie hängt, und man sieht, welche Türen noch offen stehen. Ein Tipp aufs Zimmer zeigt die Schalter für Licht und Rollläden.

Abends reicht ein Tipp auf „Ins Bett gehen“. Home Assistant macht das Garagentor zu, schließt ab und löscht unten das Licht. Hus sieht nach, ob das geklappt hat.

Repo: [hus](https://github.com/bryggers/hus) · für Home Assistant: [hus-homeassistant](https://github.com/bryggers/hus-homeassistant)

<details>
<summary>Was Hus noch kann</summary>

- Wände halten im Plan das Licht auf, durch offene Türen scheint es nach nebenan.
- Steht die Terrassentür offen, bleibt der Rollladen davor oben. So sperrt sich keiner aus.
- Schloss und Garagentor öffnet Hus nur mit einem Passkey, etwa mit Face ID oder Fingerabdruck.
- Der Mähroboter fährt im Plan mit. Hell ist der Rasen, wo er schon war.
- Kameras gibt es live, aber nur für Erwachsene. Kinder schalten Licht, Rollläden und Szenen, sonst nichts.
- Auf der Startseite steht, wer da ist. Sind alle weg, steht dort, ob abgeschlossen ist und ob der Backofen noch heizt.
- Die Stromkurve mittelt nicht, sonst ginge der Wasserkocher unter. Darunter steht, welches Gerät wann lief.
- Fällt der Strom aus, sagt Hus, um wie viel Uhr es selbst ausgeht. Dafür braucht es eine USV.
- Für den Apple TV gibt es eine Fernbedienung, mit Wischen, Apps und Tastatur.
- Den Grundriss rät Hus aus den Räumen in Home Assistant. Mit den Maßen aus dem Bauplan wird es das eigene Haus.

</details>
<br clear="right">

### Im Vorbeigehen

Bei uns in der Küche hängt ein Monitor über der Tür zum Bryggers. Mit Absicht kein Touchscreen. Zum Schalten sind die Schalter an der Wand da und zur Not das Handy.

Wer zu Hause ist und was die Kameras sehen, steht dort nicht. In der Küche steht auch mal Besuch.

Es ist 17:10 Uhr. Ich will noch schnell Milch holen, bevor die Waschmaschine um 17:35 Uhr fertig ist. Auf dem Monitor zeigt **Hus**, dass Idas Fenster noch gekippt ist. Im Grundriss leuchtet Emils Zimmer gelb.

<p align="center">
  <picture>
    <source media="(max-width: 1011px)" srcset="grafik/monitor.webp" width="540">
    <img src="grafik/monitor.webp" width="49%" alt="Küchenmonitor um 17:10 Uhr. Idas Fenster ist seit 11:50 Uhr gekippt. Im oberen Grundriss brennt bei Emil Licht. Draußen 2 Grad, drinnen 22. 2,1 kW aus dem Netz. Biomüll in zwei Tagen, Spülmaschine bis 18:40 Uhr, Waschmaschine bis 17:35 Uhr, Kombi 540 km.">
  </picture>
  <picture>
    <source media="(max-width: 1011px)" srcset="grafik/echo-show.webp" width="540">
    <img src="grafik/echo-show.webp" width="49%" alt="Echo Show im Flur um 17:10 Uhr. Unter „Fenster Ida schließen.“ steht „Emil · Licht an“. Unten zeigt „Licht oben · 1 an“, dass in einem Zimmer Licht brennt.">
  </picture>
</p>

Der Echo Show 8 im Flur erinnert mich an beides. Um das Licht auszuschalten, tippe ich auf „Licht oben“ und dann auf „Emil“. Für Idas Fenster muss ich doch noch mal die Treppe hoch.

Auf dem Echo läuft [techo5](https://github.com/HuskerMinion/techo5). Diese Ansicht gibt es nur in unserer Hus-Version.

### Einer bleibt an

<picture>
  <source media="(max-width: 1011px)" srcset="grafik/server.webp" width="620">
  <img src="grafik/server.webp" width="340" align="right" alt="Nachts im Regal leuchtet ein kleiner Server mit den Zeichen aller fünf Apps und einem grünen Licht. Darunter: Hus braucht Home Assistant, Kvit braucht Paperless-ngx.">
</picture>

**Was man braucht**, ist ein kleiner Server, der rund um die Uhr läuft. Darauf laufen alle fünf Apps in Docker. Für Styr, Pleje und Vink reicht das.

Hus braucht außerdem [Home Assistant](https://www.home-assistant.io). Pleje bekommt von dort Zähler, Batterien und Wetter, Vink die Alarme aus dem Haus. Kvit braucht [Paperless-ngx](https://github.com/paperless-ngx/paperless-ngx), das Archiv für Post und Belege.

Wie alle fünf auf einem Rechner laufen, zeigt die [gemeinsame Anleitung](https://github.com/bryggers/.github/blob/main/ZUSAMMEN.md). Wie man eine App installiert, steht in ihrem Repo.

<details>
<summary>Nicht nötig, aber sinnvoll</summary>

- Mit Alertmanager zeigt Vink alle Alarme aus dem Monitoring.
- Home Assistant kann seine Messwerte auch nach VictoriaMetrics schreiben. Das macht die Integration [InfluxDB](https://www.home-assistant.io/integrations/influxdb/), VictoriaMetrics [versteht das Format](https://docs.victoriametrics.com/victoriametrics/integrations/influxdb/). Erst damit findet Pleje dort alte Zählerstände, und Regeln gehen auch. Unsere merkt, wenn der Gefrierschrank im Bryggers mehr Strom zieht als sonst.
- [Grafana](https://grafana.com/oss/grafana/) macht aus den Werten Kurven. Unseres weiß, wie viel Kaffee wir trinken.
- Kvit erkennt Zahlungsdaten aus E-Rechnungen und GiroCodes auch ohne KI. Für die einzelnen Artikel auf einem Kassenbon braucht es eine KI, die Bilder lesen kann. [Welche Daten wohin gehen](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#lesen-mit-und-ohne-ki)

</details>
<br clear="right">

### Wie sie zusammenarbeiten

Styr, Pleje und Vink laufen auch allein. Auf einem Rechner findet Pleje Styr und Vink über ihre Standardports. So findet auch Kvit Styr. Zum Verbinden prüfst du die Adresse und vergleichst die Zahl auf beiden Seiten. Hus verbindet sich nur mit Home Assistant.

Im Bild zeigt die Farbe, von welcher App etwas kommt. Grau kommt von den anderen Programmen.

<p align="center">
  <picture>
    <source media="(min-width: 1012px) and (prefers-color-scheme: dark)" srcset="grafik/zusammenspiel-dunkel.svg?v=18">
    <source media="(max-width: 1011px) and (prefers-color-scheme: dark)" srcset="grafik/zusammenspiel-schmal-dunkel.svg?v=18" width="400">
    <source media="(max-width: 1011px)" srcset="grafik/zusammenspiel-schmal-hell.svg?v=18" width="400">
    <img src="grafik/zusammenspiel-hell.svg?v=18" width="100%" alt="Kvit holt Belege aus Paperless-ngx, trägt Betrag und Frist dort ein und räumt in Styr ein, was auf Kassenbons steht. Home Assistant bekommt von Kvit Fristen und Zähler gemeinsamer Aufgaben. Styr sagt Pleje, welche Batterien im Vorrat sind. Pleje bucht dort Verbrauchtes aus, setzt Fehlendes auf die Einkaufsliste und sagt, was fällig ist. Vink erfährt von Pleje, was überfällig ist, welche Batterie ein Gerät braucht und ob noch eine da ist. Zurück kommt, was erledigt ist und was fehlt. Home Assistant schickt Zähler, Batterien und Wetter an Pleje, Alarme aus dem Haus an Vink, den Stand der Geräte an Hus und Änderungen an Liste und Essensplan an Styr. Es bekommt Liste und Essensplan von Styr, Aufgaben von Pleje und alle Alarme von Vink, und Hus schaltet darüber die Geräte. Auch die Aufgaben aus Pleje kommen über Home Assistant zu Hus. Wer sie dort abhakt, erledigt sie damit in Pleje. Alle fünf schicken Metriken an VictoriaMetrics oder Prometheus. Pleje holt sich dort alte Zählerstände, Vink die Kurve zum Alarm, Hus die Stromkurven. Alarme von dort laufen über Alertmanager zu Vink, und Vink schaltet dort stumm.">
  </picture>
</p>

<details>
<summary>Noch zwei Beispiele: Kaffeemaschine und Spülmaschinentabs</summary>

**Die Kaffeemaschine will entkalkt werden.** Sie zählt mit, wie viele Getränke es bis dahin noch sind. Home Assistant liest das aus, und in Pleje steht dann „noch 34 Getränke“. Ist sie dran, stehen die Schritte und der passende Entkalker gleich an der Aufgabe. Danach springt der Zähler zurück. Pleje merkt das, hakt die Aufgabe ab und zieht den Entkalker vom Bestand ab.

**Die Spülmaschinentabs gehen zur Neige.** Nach jedem Spülgang zählt Pleje einen Tab weniger. Den Zähler liefert Home Assistant. Sind nur noch fünf Tabs da, erinnert Pleje ans Nachkaufen. Ab wie vielen, legt man selbst fest. Ein Tipp in Pleje setzt die Tabs in Styr auf die Einkaufsliste.

**Und sonst:**

- Den Kassenbon scannt man wie jeden anderen Beleg. Mit einer passenden KI liest Kvit die Artikel, und ein Tipp räumt den Einkauf in Styr in den Vorrat. Von der Einkaufsliste ist er dann auch weg.
- In Hus steht bei der Waschmaschine, wann die Trommel gereinigt werden muss. Ein Tipp dort hakt die Aufgabe in Pleje ab.
- Bleibt eine wichtige Wartung liegen, meldet sich Vink. Abhaken kann man sie gleich dort.
- Fehlt in den nächsten 30 Tagen ein Filter, steht er in Pleje unter „Bestellen“, mit Teilenummer und Link.
- In Home Assistant stehen Einkaufsliste, Essensplan, Wartung und Alarme als normale Entitäten, für Dashboards und Automationen.

</details>

### An der Tür klappert es

<picture>
  <source media="(max-width: 1011px)" srcset="grafik/klap.svg" width="620">
  <img src="grafik/klap.svg" width="340" align="right" alt="Eine Flipdot-Tafel mit gelben Punkten fragt: Ist hier noch frei?">
</picture>

Das ist **[Klap](https://github.com/Subnet-Zero/klap)**. Es bringt Text und Zeichnungen auf unser Flipdot, eine Tafel mit 1840 Klappen. Gern wäre es die sechste App im Haus, nur weiß ich bis heute nicht, was es mit den anderen zu besprechen hätte.

Der Platz bleibt frei, bis&nbsp;mir&nbsp;etwas&nbsp;einfällt.<br clear="right">

### Zum Mitnehmen

Fertige Produkte sind das nicht. Wir benutzen sie, und vielleicht kann jemand etwas davon gebrauchen. [Fehler und Wünsche](https://github.com/bryggers/.github/blob/main/EINSTIEG.md#fehler-oder-wunsch-melden) gern mit einem erfundenen Beispiel. Die Meldungen sind öffentlich. Alles steht unter der AGPL-3.0.

Das Haus und der Schornsteinfeger auf den Bildern sind erfunden, die Apps nicht.

<p align="center"><sub><a href="https://www.marienfeldt.net">marienfeldt.net</a> · gebaut mit Claude Code</sub></p>
