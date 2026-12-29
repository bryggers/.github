// Gleichzeitige Entscheidungen in zwei frisch eingerichteten Apps.
// Ausschließlich für den leeren Runner der Installationsprobe.
import assert from 'node:assert/strict';
assert.equal(process.env.GITHUB_ACTIONS, 'true');
const RUNDEN = 8;
const basis = 'https://' + process.env.HAUS;
const W = { pleje: basis + ':3100', styr: basis + ':3000', vink: basis + ':3300' };
// So kennen sich die Apps untereinander, im Docker-Netz aus der Anleitung.
const NETZ = { pleje: 'http://pleje:3000', styr: 'http://styr:3000', vink: 'http://vink:3000' };
const SEITE = { pleje: '/einstellungen', styr: '/einstellungen/verbindungen', vink: '/einstellungen/apps' };
const kekse = {};
const warten = (ms) => new Promise((f) => setTimeout(f, ms));
const zufall = (n) => Math.random() * n;
async function anmelden(app) {
	const r = await fetch(`${W[app]}/einrichten`, { method: 'POST', redirect: 'manual', headers: { origin: W[app], 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ anzeigename: 'Anna', benutzername: 'anna', passwort: 'ein-langes-passwort', passwort_wiederholt: 'ein-langes-passwort' }) });
	kekse[app] = r.headers.getSetCookie().map((k) => k.split(';')[0]).join('; ');
	if (!kekse[app]) throw new Error(`${app}: ${r.status}`);
}
async function tun(app, was, felder) {
	const r = await fetch(`${W[app]}${SEITE[app]}?/${was}`, { method: 'POST', headers: { origin: W[app], cookie: kekse[app], 'x-sveltekit-action': 'true', 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(felder) });
	return r.json().then((d) => d.type, () => `HTTP ${r.status}`);
}
const holen = (app, weg) => fetch(W[app] + weg, { headers: { cookie: kekse[app], accept: 'application/json' } }).then((r) => r.json());
/** Die Fragen, die gerade dastehen: in Styr über seinen Weg, sonst mit den Daten des Rahmens. */
async function fragen(app, von) {
	if (app === 'styr') return (await holen('styr', '/einstellungen/verbindungen/klopfen?gaeste')).gaeste.filter((g) => g.app === von);
	const t = await fetch(`${W[app]}${SEITE[app]}/__data.json?x-sveltekit-invalidated=1${app === 'vink' ? '1' : ''}1`, { headers: { cookie: kekse[app] } }).then((r) => r.text());
	const l = [];
	for (const zeile of t.split('\n')) { try { for (const n of JSON.parse(zeile).nodes ?? []) if (n?.data) { const d = n.data; const wert = (i) => { const w = d[i]; return Array.isArray(w) ? w.map(wert) : w && typeof w === 'object' ? Object.fromEntries(Object.entries(w).map(([k, j]) => [k, wert(j)])) : w; }; const k = wert(0)?.klopft; if (k) l.push(...(Array.isArray(k) ? k : k.gaeste)); } } catch {} }
	return l.filter((g) => g.app === von);
}
const stand = async (app, von) => (await holen(app, '/api/v1/verbund'))[von];
const TRENNEN = { pleje: (x) => ['pleje', `${x}_trennen`, {}], vink: () => ['vink', 'trennen', { app: 'pleje' }], styr: () => ['styr', 'trennen', {}] };
const zahl = {}, schief = [];
async function runde(a, b, i) {
	const beide = i === 0 || Math.random() < 0.4, wer = beide ? [[a, b], [b, a]] : [Math.random() < 0.5 ? [a, b] : [b, a]];
	const plan = [];
	await Promise.all(wer.map(async ([k, z]) => {
		await warten(zufall(15));
		const klopft = tun(k, 'klopfen', { app: z, url: NETZ[z] });
		if (i && Math.random() < 0.35) plan.push(`${k} bricht ab`), void (await warten(zufall(60)), await tun(k, 'klopfen_zurueck', { app: z }));
		await klopft;
		const [f] = await fragen(z, k);
		if (!f) return plan.push(`${z} sieht keine Frage`);
		const was = !i || Math.random() < 0.75 ? 'erlauben' : 'ablehnen';
		const abbruch = i && Math.random() < 0.35 ? warten(zufall(50)).then(() => (plan.push(`${k} bricht spät ab`), tun(k, 'klopfen_zurueck', { app: z }))) : null;
		if (i && Math.random() < 0.2) await Promise.all([tun(z, `klopfen_${was}`, { app: k, nr: f.nr }), tun(z, 'klopfen_erlauben', { app: k, nr: f.nr })]);
		else await tun(z, `klopfen_${was}`, { app: k, nr: f.nr });
		plan.push(`${z}: ${was}`);
		await abbruch;
	}));
	// Zum Aufräumen gehen noch Absagen hin und her.
	let s;
	for (let n = 0; n < (50); n++) { await warten(60); s = await Promise.all([stand(a, b), stand(b, a)]); if (s[0].stand === s[1].stand && s[0].stand !== 'fehler') break; }
	const bild = `${s[0].stand}/${s[1].stand}`;
	if (i === 0) assert.equal(bild, 'verbunden/verbunden', a + ' und ' + b);
	zahl[bild] = (zahl[bild] ?? 0) + 1;
	if (!['verbunden/verbunden', 'aus/aus'].includes(bild) || (s[0].stand === 'verbunden' && !(s[0].gegenseitig && s[1].gegenseitig))) schief.push(`${a}-${b} Runde ${i}: ${bild} nach ${plan.join(', ')}`);
	await tun(a, 'klopfen_zurueck', { app: b }); await tun(b, 'klopfen_zurueck', { app: a });
	for (const f of await fragen(a, b)) await tun(a, 'klopfen_ablehnen', { app: b, nr: f.nr });
	for (const f of await fragen(b, a)) await tun(b, 'klopfen_ablehnen', { app: a, nr: f.nr });
	await tun(...TRENNEN[Math.random() < 0.5 ? a : b](b)); await warten(40);
	for (const x of [a, b]) if ((await stand(x, x === a ? b : a)).stand !== 'aus') await tun(...TRENNEN[x](x === a ? b : a));
}
await Promise.all(Object.keys(W).map(anmelden));
const ab = performance.now();
await Promise.all([['pleje', 'vink'], ['pleje', 'styr']].map(async ([a, b]) => { for (let i = 0; i < RUNDEN; i++) await runde(a, b, i); }));
console.log(`${RUNDEN * 2} Runden in ${Math.round((performance.now() - ab) / 1000)} s:`, zahl);
assert.equal(schief.length, 0, schief.join('\n'));
assert.ok(zahl['verbunden/verbunden'] >= 2);
console.log('Beide Seiten stimmen in allen Runden überein.');

// Beim ersten Verbinden von Kvit und Styr gibt nur Styr Zugriff.
// Beide müssen dieselbe Zahl zeigen und die Verbindung anschließend kennen.
if (process.env.MIT_PAPERLESS === 'ja') {
	W.kvit = basis + ':3400';
	SEITE.kvit = '/einstellungen';
	const r = await fetch(W.kvit + '/anmelden', {
		method: 'POST', redirect: 'manual', headers: { origin: W.kvit, accept: 'text/html' },
		body: new URLSearchParams({ benutzername: 'anna', passwort: 'probewelt' })
	});
	assert.equal(r.status, 303, 'Anmeldung bei Kvit');
	kekse.kvit = r.headers.getSetCookie().map((k) => k.split(';')[0]).join('; ');
	const weg = '/einstellungen/klopfen';
	let zustand;
	for (let i = 0; i < 40; i++) {
		zustand = await holen('kvit', weg);
		if (zustand.gefunden) break;
		await warten(500);
	}
	assert.ok(zustand.gefunden?.some((n) => n.url === NETZ.styr && n.klopfen), 'Styr unter Gefunden');
	assert.equal(await tun('kvit', 'klopfen', { app: 'styr', url: NETZ.styr }), 'success');
	const [frage] = await fragen('styr', 'kvit');
	const lage = await holen('kvit', weg + '?app=styr');
	assert.ok(frage && frage.zahl && frage.zahl === lage.zahl, 'Gleiche Zahl in Kvit und Styr');
	assert.equal(await tun('styr', 'klopfen_erlauben', { app: 'kvit', nr: frage.nr }), 'success');
	assert.equal((await holen('kvit', weg)).verbunden, true);
	assert.ok((await holen('styr', '/einstellungen/verbindungen/klopfen')).verbunden.includes('kvit'));
	console.log('Kvit und Styr zeigen dieselbe Zahl und bestätigen die Verbindung.');
}
