import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'ATOMLeadGen.html'), 'utf8');
const version = JSON.parse(readFileSync(join(root, 'ATOM_DESIGN_SYSTEM_VERSION.json'), 'utf8'));

test('valid document structure', () => {
  assert.match(html, /^<!DOCTYPE html>/i);
  assert.ok(html.includes('<html lang="en"'), 'lang attribute set');
  assert.ok(html.trim().endsWith('</html>'), 'closes html');
});

test('dark-first ATOM theme + product accent governance', () => {
  assert.ok(html.includes("data-theme=\"dark\""), 'defaults to dark theme');
  assert.ok(html.includes("data-product=\"sales-os\""), 'declares owned product surface');
  assert.ok(html.includes('#c084fc'), 'Iris product accent present');
  assert.ok(html.includes('#00f0df'), 'canonical identity teal present');
});

test('canonical typography faces loaded', () => {
  assert.ok(html.includes('Cabinet Grotesk'));
  assert.ok(html.includes('Satoshi'));
  assert.ok(html.includes('JetBrains Mono'));
});

test('workflow content preserved', () => {
  for (const s of ['Incoming Qualified Lead', 'Sarah Chen', 'TechVenture Solutions',
    'Sentiment Trend Analysis', 'Live call transcript', 'Customer Profile',
    'Call Metrics', 'Accept Transfer', 'Add Notes', 'Decline', 'Simulate Call Progress']) {
    assert.ok(html.includes(s), `preserves "${s}"`);
  }
});

test('route preserved (filename unchanged)', () => {
  // The Vercel route /ATOMLeadGen.html must keep serving; the file must exist.
  assert.ok(readFileSync(join(root, 'ATOMLeadGen.html'), 'utf8').length > 0);
});

test('accessibility affordances present', () => {
  assert.ok(html.includes('skip-link'), 'skip link');
  assert.ok(html.includes('aria-live'), 'live regions');
  assert.ok(html.includes('role="dialog"'), 'dialog role');
  assert.ok(html.includes('aria-modal="true"'), 'modal semantics');
  assert.ok(html.includes('prefers-reduced-motion'), 'reduced motion');
  assert.ok(html.includes('min-height: 44px') || html.includes('min-height: 44px;') || html.includes('44px'), 'touch targets');
});

test('no native dialog anti-patterns', () => {
  assert.doesNotMatch(html, /\balert\s*\(/, 'no alert()');
  assert.doesNotMatch(html, /\bprompt\s*\(/, 'no prompt()');
  assert.doesNotMatch(html, /\bconfirm\s*\(/, 'no confirm()');
});

test('approval + evidence patterns for agent behavior', () => {
  assert.ok(html.includes('Approve lead transfer') || html.includes('Approve'), 'approval gate');
  assert.ok(html.toLowerCase().includes('evidence'), 'evidence trail');
  assert.ok(html.includes('ai-state'), 'AI state indicator');
});

test('Nirmata endorsement + canonical product name', () => {
  assert.ok(html.includes('ATOM, a Nirmata Holdings company'));
  assert.ok(html.includes('ATOM SalesOS'));
});

test('version metadata consistent across files', () => {
  assert.equal(version.upstreamVersion, '2.2.2');
  assert.equal(version.upstreamCommit, '4dc80b9');
  assert.ok(html.includes(`content="${version.upstreamVersion}"`), 'html meta version matches JSON');
  assert.ok(html.includes(`content="${version.upstreamCommit}"`), 'html meta commit matches JSON');
});

test('no legacy pre-adoption palette', () => {
  for (const hex of ['#38bdf8', '#0a0e1a', '#1a1f2e', '#60a5fa', '#141925', '#2a3142']) {
    assert.ok(!html.toLowerCase().includes(hex), `legacy ${hex} removed`);
  }
});
