// Nur für die Probe. Auf dem Runner endet HTTPS vor den lokal gebundenen Ports.
import { readFileSync } from 'node:fs';
import { createServer } from 'node:https';
import { request } from 'node:http';

const tls = { key: readFileSync('probe.key'), cert: readFileSync('probe.crt') };
for (const port of [3000, 3100, 3200, 3300, 3400]) {
	createServer(tls, (req, res) => {
		const hin = request({ host: '127.0.0.1', port, path: req.url, method: req.method, headers: req.headers }, (antwort) => {
			res.writeHead(antwort.statusCode, antwort.headers);
			antwort.pipe(res);
		});
		hin.on('error', () => res.writeHead(502).end());
		req.pipe(hin);
	}).listen(port, process.env.HAUS);
}
