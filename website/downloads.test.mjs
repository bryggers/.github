import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { kopierePakete } from './einrichten.mjs';

const namen = ['bryggers-linux-amd64.tar.gz', 'bryggers-linux-arm64.tar.gz', 'bryggers-quellcode.tar.gz'];
function quelle(t) {
  const ordner = mkdtempSync(join(tmpdir(), 'bryggers-'));
  t.after(() => rmSync(ordner, { recursive: true, force: true }));
  for (const name of [...namen, 'privat']) writeFileSync(join(ordner, name), name);
  const summen = namen.map((name) => createHash('sha256').update(name).digest('hex') + '  ' + name);
  writeFileSync(join(ordner, 'SHA256SUMS'), summen.join('\n') + '\n');
  return ordner;
}

test('nur die beiden Linux-Pakete, der Quellcode und die Prüfsummen gehen online', (t) => {
  const von = quelle(t);
  const ziel = join(von, 'downloads');
  kopierePakete(von, ziel);
  assert.deepEqual(readdirSync(ziel).sort(), ['SHA256SUMS', ...namen]);
});

test('eine Abweichung von der veröffentlichten Prüfsumme stoppt den Bau', (t) => {
  const von = quelle(t);
  writeFileSync(join(von, namen[0]), 'falscher Stand');
  assert.throws(() => kopierePakete(von, join(von, 'downloads')), /Prüfsummen/);
});

test('ein Link auf eine private Datei ist kein Download', (t) => {
  const von = quelle(t);
  rmSync(join(von, 'SHA256SUMS'));
  symlinkSync('privat', join(von, 'SHA256SUMS'));
  assert.throws(() => kopierePakete(von, join(von, 'downloads')), /SHA256SUMS/);
});
