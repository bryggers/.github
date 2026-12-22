#!/usr/bin/env python3
"""Zeichnet die Grafik „Zusammenspiel“ für die Profilseite.

Vier Fassungen in profile/grafik: zusammenspiel-{hell,dunkel}.svg für breite
Fenster und zusammenspiel-schmal-{hell,dunkel}.svg hochkant fürs iPhone.

Aufruf ohne Argumente. Braucht nur die Python-Standardbibliothek. Die Symbole
der Apps liegen als symbol-<name>.svg im selben Ordner wie die Grafik und
werden eingebettet, weil GitHub in Bildern keine weiteren Dateien nachlädt.
"""
import base64
import html
from pathlib import Path

GRAFIK = Path(__file__).resolve().parent.parent / 'profile' / 'grafik'
SCHRIFT = '-apple-system,BlinkMacSystemFont,&quot;Segoe UI&quot;,Helvetica,Arial,sans-serif'
BREITE, HOEHE = 880, 536

THEMEN = {
    'hell': dict(linie='#8c959f', leise='#59636e', grund='#ffffff', kasten='#f6f8fa',
                 rand='#d1d9e0', text='#1f2328', geplant='#9a6700'),
    'dunkel': dict(linie='#7d8590', leise='#9198a1', grund='#0d1117', kasten='#151b23',
                   rand='#3d444d', text='#f0f6fc', geplant='#d29922'),
}

R = 36           # halbe Kantenlänge der Symbole
MITTE = 230      # Mitte der Symbolreihe
APPS = [
    ('styr', 'Styr', 'Einkauf, Vorrat, Essen', 130),
    ('pleje', 'Pleje', 'Was im Haus dran ist', 340),
    ('vink', 'Vink', 'Alarm', 550),
    ('klap', 'Klap', 'Zeug aufs Flipdot', 760),
]
X = {name: x for name, _, _, x in APPS}


def bauen(thema: str, f: dict) -> str:
    o: list[str] = []

    def schild(x: float, y: float, text: str, farbe: str | None = None) -> None:
        b = len(text) * 6.75 + 20
        o.append(f'<rect x="{x - b / 2:.1f}" y="{y - 12}" width="{b:.1f}" height="24" rx="12" '
                 f'fill="{f["grund"]}" stroke="{f["rand"]}"/>')
        o.append(f'<text x="{x}" y="{y + 4.5}" text-anchor="middle" font-size="13" '
                 f'fill="{farbe or f["leise"]}">{html.escape(text)}</text>')

    def kasten(x: float, y: float, b: float, h: float, titel: str, unter: str) -> None:
        o.append(f'<rect x="{x}" y="{y}" width="{b}" height="{h}" rx="14" fill="{f["kasten"]}" stroke="{f["rand"]}"/>')
        o.append(f'<text x="{x + b / 2}" y="{y + 27}" text-anchor="middle" font-size="16" font-weight="600" '
                 f'fill="{f["text"]}">{html.escape(titel)}</text>')
        o.append(f'<text x="{x + b / 2}" y="{y + 46}" text-anchor="middle" font-size="13" '
                 f'fill="{f["leise"]}">{html.escape(unter)}</text>')

    def pfeil(weg: str, beide: bool = False, geplant: bool = False) -> None:
        spitze = 'g' if geplant else 'p'
        o.append(f'<path d="{weg}" fill="none" stroke="{f["geplant"] if geplant else f["linie"]}" stroke-width="1.75"'
                 + (' stroke-dasharray="5 5"' if geplant else '')
                 + (f' marker-start="url(#{spitze})"' if beide else '')
                 + f' marker-end="url(#{spitze})"/>')

    o.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {BREITE} {HOEHE}" width="{BREITE}" '
             f'height="{HOEHE}" font-family="{SCHRIFT}" role="img" '
             'aria-label="Wie Styr, Pleje, Vink und Klap mit Home Assistant zusammenarbeiten">')
    o.append('<defs>')
    for kennung, farbe in (('p', f['linie']), ('g', f['geplant'])):
        o.append(f'<marker id="{kennung}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" '
                 f'orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="{farbe}"/></marker>')
    o.append('</defs>')

    # Die drei, die zusammenarbeiten. Klap steht daneben.
    oben, unten = 158, 334
    o.append(f'<rect x="24" y="{oben}" width="632" height="{unten - oben}" rx="18" fill="{f["kasten"]}" stroke="{f["rand"]}"/>')

    kasten(24, 20, 832, 62, 'Home Assistant', 'Geräte, Zähler, Batterien, Wetter')
    kasten(240, 398, 416, 62, 'VictoriaMetrics oder Prometheus', 'mit vmalert oder Alertmanager')

    kopf = MITTE - R - 5
    for name in ('styr', 'pleje', 'vink'):
        pfeil(f'M{X[name]},85 L{X[name]},{kopf}', beide=name != 'vink')
    pfeil(f'M{X["klap"]},{kopf} L{X["klap"]},85')
    pfeil(f'M{X["styr"] + R + 6},{MITTE} L{X["pleje"] - R - 6},{MITTE}', beide=True)
    pfeil(f'M{X["pleje"] + R + 6},{MITTE} L{X["vink"] - R - 6},{MITTE}')
    pfeil(f'M{X["pleje"]},{unten - 16} L{X["pleje"]},395')
    pfeil(f'M{X["vink"]},395 L{X["vink"]},{unten - 16}')
    pfeil(f'M620,{unten} C620,382 {X["klap"]},382 {X["klap"]},{unten - 14}', geplant=True)

    for name, text in (('styr', 'Liste, Essensplan'), ('pleje', 'Zähler, Batterien'), ('vink', 'Alarme'), ('klap', 'Tafel')):
        schild(X[name], 120, text)
    schild((X['styr'] + X['pleje']) / 2, MITTE - 22, 'Batterien')
    schild((X['pleje'] + X['vink']) / 2, MITTE - 22, 'Überfälliges')
    schild(X['pleje'], 366, 'Messwerte')
    schild(X['vink'], 366, 'Alarme')
    schild(738, 372, 'geplant: Alarme, Küchentimer', f['geplant'])

    for name, titel, unter, x in APPS:
        bild = base64.b64encode((GRAFIK / f'symbol-{name}.svg').read_bytes()).decode()
        o.append(f'<image href="data:image/svg+xml;base64,{bild}" x="{x - R}" y="{MITTE - R}" width="{2 * R}" height="{2 * R}"/>')
        if thema == 'dunkel':  # sonst verschwindet das schwarze Klap-Symbol im Hintergrund
            o.append(f'<rect x="{x - R + .5}" y="{MITTE - R + .5}" width="{2 * R - 1}" height="{2 * R - 1}" rx="{2 * R * .225:.1f}" '
                     f'fill="none" stroke="{f["rand"]}"/>')
        o.append(f'<text x="{x}" y="{MITTE + R + 22}" text-anchor="middle" font-size="15" font-weight="600" fill="{f["text"]}">{titel}</text>')
        o.append(f'<text x="{x}" y="{MITTE + R + 41}" text-anchor="middle" font-size="13" fill="{f["leise"]}">{html.escape(unter)}</text>')

    y = HOEHE - 54
    o.append(f'<rect x="24" y="{y}" width="832" height="42" rx="12" fill="{f["kasten"]}" stroke="{f["rand"]}"/>')
    o.append(f'<text x="{BREITE / 2}" y="{y + 26}" text-anchor="middle" font-size="13.5" fill="{f["leise"]}">'
             f'<tspan font-weight="600" fill="{f["text"]}">Ein Gerüst für alle</tspan>'
             '  SvelteKit · OpenID Connect · Metriken · App auf dem Home-Bildschirm</text>')
    o.append('</svg>')
    return '\n'.join(o) + '\n'


def bauen_schmal(thema: str, f: dict) -> str:
    """Dieselbe Aussage um 90 Grad gedreht: Home Assistant links, die Apps untereinander."""
    b, h, r, x = 360, 520, 28, 222
    y = {'styr': 58, 'pleje': 184, 'vink': 310, 'klap': 462}
    o: list[str] = []

    def schild(cx: float, cy: float, text: str, farbe: str | None = None) -> None:
        w = len(text) * 6.2 + 18
        o.append(f'<rect x="{cx - w / 2:.1f}" y="{cy - 11}" width="{w:.1f}" height="22" rx="11" '
                 f'fill="{f["grund"]}" stroke="{f["rand"]}"/>')
        o.append(f'<text x="{cx}" y="{cy + 4}" text-anchor="middle" font-size="12" '
                 f'fill="{farbe or f["leise"]}">{html.escape(text)}</text>')

    def balken(bx: float, by: float, bw: float, bh: float, text: str) -> None:
        cx, cy = bx + bw / 2, by + bh / 2
        o.append(f'<rect x="{bx}" y="{by}" width="{bw}" height="{bh}" rx="12" fill="{f["kasten"]}" stroke="{f["rand"]}"/>')
        o.append(f'<text transform="translate({cx + 4.5} {cy}) rotate(-90)" text-anchor="middle" font-size="13.5" '
                 f'font-weight="600" fill="{f["text"]}">{html.escape(text)}</text>')

    def pfeil(weg: str, beide: bool = False, geplant: bool = False) -> None:
        spitze = 'g' if geplant else 'p'
        o.append(f'<path d="{weg}" fill="none" stroke="{f["geplant"] if geplant else f["linie"]}" stroke-width="1.6"'
                 + (' stroke-dasharray="5 5"' if geplant else '')
                 + (f' marker-start="url(#{spitze})"' if beide else '')
                 + f' marker-end="url(#{spitze})"/>')

    o.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}" width="{b}" height="{h}" '
             f'font-family="{SCHRIFT}" role="img" '
             'aria-label="Wie Styr, Pleje, Vink und Klap mit Home Assistant zusammenarbeiten">')
    o.append('<defs>')
    for kennung, farbe in (('p', f['linie']), ('g', f['geplant'])):
        o.append(f'<marker id="{kennung}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" '
                 f'orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="{farbe}"/></marker>')
    o.append('</defs>')

    unten = y['vink'] + r + 32
    o.append(f'<rect x="{x - 54}" y="12" width="108" height="{unten - 12}" rx="16" fill="{f["kasten"]}" stroke="{f["rand"]}"/>')
    balken(4, 12, 40, h - 20, 'Home Assistant')
    balken(316, y['pleje'] - 44, 40, unten - y['pleje'] + 44, 'VictoriaMetrics, Prometheus')

    for name in ('styr', 'pleje', 'vink'):
        pfeil(f'M47,{y[name]} L{x - r - 5},{y[name]}', beide=name != 'vink')
    pfeil(f'M{x - r - 5},{y["klap"]} L47,{y["klap"]}')
    for eins, zwei in (('styr', 'pleje'), ('pleje', 'vink')):
        pfeil(f'M{x},{y[eins] + r + 26} L{x},{y[zwei] - r - 5}', beide=zwei != 'vink')
    pfeil(f'M{x + r + 5},{y["pleje"]} L313,{y["pleje"]}')
    pfeil(f'M313,{y["vink"]} L{x + r + 5},{y["vink"]}')
    pfeil(f'M{x},{unten + 2} L{x},{y["klap"] - r - 5}', geplant=True)

    for name, text in (('styr', 'Liste, Essen'), ('pleje', 'Zähler'), ('vink', 'Alarme'), ('klap', 'Tafel')):
        schild(106, y[name], text)
    schild(x, (y['styr'] + y['pleje']) / 2 + 11, 'Batterien')
    schild(x, (y['pleje'] + y['vink']) / 2 + 11, 'Überfälliges')
    schild(x, (unten + y['klap'] - r) / 2 - 2, 'geplant: Alarme, Küchentimer', f['geplant'])

    for name, titel, _, _ in APPS:
        bild = base64.b64encode((GRAFIK / f'symbol-{name}.svg').read_bytes()).decode()
        o.append(f'<image href="data:image/svg+xml;base64,{bild}" x="{x - r}" y="{y[name] - r}" width="{2 * r}" height="{2 * r}"/>')
        if thema == 'dunkel':
            o.append(f'<rect x="{x - r + .5}" y="{y[name] - r + .5}" width="{2 * r - 1}" height="{2 * r - 1}" rx="{2 * r * .225:.1f}" '
                     f'fill="none" stroke="{f["rand"]}"/>')
        o.append(f'<text x="{x}" y="{y[name] + r + 17}" text-anchor="middle" font-size="14" font-weight="600" fill="{f["text"]}">{titel}</text>')
    o.append('</svg>')
    return '\n'.join(o) + '\n'


for thema, farben in THEMEN.items():
    for name, inhalt in ((f'zusammenspiel-{thema}', bauen(thema, farben)),
                         (f'zusammenspiel-schmal-{thema}', bauen_schmal(thema, farben))):
        ziel = GRAFIK / f'{name}.svg'
        ziel.write_text(inhalt, encoding='utf-8')
        print(ziel.name, ziel.stat().st_size, 'Bytes')
