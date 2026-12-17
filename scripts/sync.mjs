#!/usr/bin/env node
/**
 * Pulls the lexicon from its source and rebuilds everything derived from it.
 *
 *   node scripts/sync.mjs
 *
 * Source of truth: https://voicesmiths.com/pronounce/tech-terms.json and .pls
 * (the pronunciation dictionary the entries are written and checked in).
 * Writes tech-terms.json, tech-terms.pls, tech-terms.csv and the term table in
 * README.md between the <!-- terms:start --> / <!-- terms:end --> markers.
 * No dependencies; Node 18+.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const BASE = process.env.LEXICON_BASE || 'https://voicesmiths.com/pronounce';

async function get(path) {
  let last;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(`${BASE}/${path}`, {
        headers: { 'User-Agent': 'tts-pronunciation-lexicon-sync' },
        signal: AbortSignal.timeout(30_000),
      });
      if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
      return await res.text();
    } catch (e) {
      last = e;
      console.warn(`${path}: attempt ${attempt} failed: ${e.cause?.code || e.message}`);
      await new Promise((r) => setTimeout(r, attempt * 5_000));
    }
  }
  throw last;
}

const jsonText = await get('tech-terms.json');
const pls = await get('tech-terms.pls');
const data = JSON.parse(jsonText);
if (!Array.isArray(data.terms) || data.terms.length < 50) {
  throw new Error(`unexpected tech-terms.json: ${data.terms?.length ?? 0} terms`);
}
if (!pls.includes('<lexicon') || !pls.includes('<lexeme>')) {
  throw new Error('unexpected tech-terms.pls');
}

const terms = [...data.terms].sort((a, b) =>
  a.term.localeCompare(b.term, 'en', { sensitivity: 'base' })
);

writeFileSync('tech-terms.json', JSON.stringify({ ...data, terms }, null, 2) + '\n');
writeFileSync('tech-terms.pls', pls.endsWith('\n') ? pls : pls + '\n');

const csvCell = (v) => {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const csv = [
  ['term', 'say_like', 'ipa', 'tts_alias', 'common_mistakes', 'page'].join(','),
  ...terms.map((t) =>
    [t.term, t.sayLike, t.ipa, t.ttsAlias, t.commonMistakes, t.page].map(csvCell).join(',')
  ),
].join('\n');
writeFileSync('tech-terms.csv', csv + '\n');

const md = (s) => String(s ?? '').replace(/\|/g, '\\|');
const table = [
  `${terms.length} terms. Click a term to hear it said right, next to the mistake TTS engines make.`,
  '',
  '| Term | Say it like | IPA | TTS alias |',
  '| --- | --- | --- | --- |',
  ...terms.map(
    (t) => `| [${md(t.term)}](${t.page}) | ${md(t.sayLike)} | ${md(t.ipa)} | \`${md(t.ttsAlias)}\` |`
  ),
].join('\n');

const readme = readFileSync('README.md', 'utf8');
const start = '<!-- terms:start -->';
const end = '<!-- terms:end -->';
const i = readme.indexOf(start);
const j = readme.indexOf(end);
if (i < 0 || j < i) throw new Error('README.md is missing the terms markers');
writeFileSync('README.md', `${readme.slice(0, i + start.length)}\n${table}\n${readme.slice(j)}`);

console.log(`synced ${terms.length} terms`);
