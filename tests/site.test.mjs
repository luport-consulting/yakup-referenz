import { test } from 'node:test';
import assert from 'node:assert/strict';
import { commonChecks, read, walk, size } from './common.mjs';

commonChecks({
  redirect: "location.hostname==='luport.de'",
  parentTarget: 'https://consulting.luport.de',
});

test('Weiterleitung bei Direktaufruf nur auf luport.de, lokal nicht', () => {
  const h = read('index.html');
  assert.ok(h.includes("location.replace('https://consulting.luport.de/#yakup')"));
  assert.match(h, /if\(location\.hostname==='luport\.de'\)/);
});

test('Höhe und Sprache über postMessage, Herkunft geprüft, Ziel-Origin explizit', () => {
  const h = read('index.html');
  assert.match(h, /parent\.postMessage\(\{type:'luport:height',h:h,height:h\},/);
  assert.match(h, /e\.source!==parent/);
  assert.ok(!/postMessage\([^)]*'\*'\)/.test(h), 'kein pauschales * als Ziel');
});

test('gleicher Aufbau wie die anderen Detailseiten: Eyebrow, Hero, Schlagwörter, Abschnitte 01–04', () => {
  const h = read('index.html');
  assert.match(h, /class="eyebrow reveal" data-lang="de"/);
  assert.match(h, /<h1 class="hero reveal">/);
  assert.match(h, /class="meta-row reveal"><span class="tag">/);
  for (const n of ['01', '02', '03', '04']) assert.ok(h.includes(`<span class="sec-num">${n}</span>`), n);
});

test('Link zur Website: neuer Tab, noopener, in DE und EN', () => {
  const h = read('index.html');
  const links = h.match(/<a class="cta" href="https:\/\/www\.yakup-bewegung\.de\/" target="_blank" rel="noopener">/g) || [];
  assert.ok(links.length >= 1);
  assert.match(h, /Zur Website/);
  assert.match(h, /Visit the website/);
});

test('keine Kontaktdaten der Kundin oder des Kunden auf der Referenzseite', () => {
  const h = read('index.html').replace(/<script[\s\S]*?<\/script>/g, '');
  assert.ok(!/@[a-z0-9.-]+\.[a-z]{2,}/i.test(h.replace(/<style[\s\S]*?<\/style>/g, '')), 'keine E-Mail');
  assert.ok(!/\+49|0177|Heieck/.test(h), 'keine Telefonnummer oder Anschrift');
});

test('Bilder: nur zwei WebP-Aufnahmen, klein, mit Breite, Höhe und alt', () => {
  const imgs = walk().filter((f) => /\.(png|jpe?g|webp|gif|mp4|svg)$/i.test(f)).map((f) => f.replace(/.*\/media\//, 'media/'));
  assert.deepEqual(imgs.sort(), ['media/desktop.webp', 'media/mobil.webp']);
  for (const f of imgs) assert.ok(size(f) <= 120 * 1024, f);
  for (const m of read('index.html').matchAll(/<img\b[^>]*>/g)) assert.match(m[0], /width="\d+" height="\d+"[^>]*alt="[^"]+"/);
});

test('Herkunftsprüfung: new URL(e.origin) steht in try (Origin "null")', () => {
  assert.match(read('index.html'), /try\{[^}]*new URL\(e\.origin\)[^}]*\}catch\(e\)\{return false;\}/);
});
