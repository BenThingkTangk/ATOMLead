#!/usr/bin/env node
/**
 * ATOM design-system drift guard.
 * Asserts ATOMLeadGen.html carries the canonical ATOM identity and has not
 * drifted back toward the pre-adoption palette. Run: `npm run check:brand`.
 *
 * Exit 0 = in spec. Exit 1 = drift detected (prints every failure).
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'ATOMLeadGen.html'), 'utf8');
const version = JSON.parse(readFileSync(join(root, 'ATOM_DESIGN_SYSTEM_VERSION.json'), 'utf8'));

const failures = [];
const pass = [];
const lc = html.toLowerCase();

function must(label, cond) { (cond ? pass : failures).push(label); }

// --- Canonical identity must be present ---
must('canonical teal #00f0df present', lc.includes('#00f0df'));
must('teal ladder --teal-core defined', lc.includes('--teal-core'));
must('teal ladder bright/dim/deep defined', lc.includes('--teal-bright') && lc.includes('--teal-dim') && lc.includes('--teal-deep'));
must('canonical near-black base #050607', lc.includes('#050607'));
must('Iris product accent #c084fc present', lc.includes('#c084fc'));
must('display font Cabinet Grotesk', html.includes('Cabinet Grotesk'));
must('body font Satoshi', html.includes('Satoshi'));
must('mono font JetBrains Mono', html.includes('JetBrains Mono'));
must('ATOM signature easing present', lc.includes('cubic-bezier(0.16, 1, 0.3, 1)'));
must('Nirmata endorsement present', html.includes('ATOM, a Nirmata Holdings company'));
must('canonical product name ATOM SalesOS', html.includes('ATOM SalesOS'));
must('orbital mark present', lc.includes('orbital mark') || lc.includes('orbit-electron'));
must('traffic-light chrome tokens', lc.includes('--tl-red') && lc.includes('--tl-green'));
must('AI-state pattern present', lc.includes('ai-state'));
must('evidence/audit trail present', lc.includes('evidence'));
must('reduced-motion honored', lc.includes('prefers-reduced-motion'));
must('skip link present', lc.includes('skip-link'));
must('version meta matches JSON', html.includes(`content="${version.upstreamVersion}"`));
must('version commit meta matches JSON', html.includes(`content="${version.upstreamCommit}"`));

// --- Pre-adoption palette + anti-patterns must be gone ---
const banned = {
  '#38bdf8 (legacy sky accent)': '#38bdf8',
  '#0a0e1a (legacy flat bg)': '#0a0e1a',
  '#1a1f2e (legacy card bg)': '#1a1f2e',
  '#60a5fa (legacy blue)': '#60a5fa',
  '#141925 (legacy secondary bg)': '#141925',
  '#2a3142 (legacy border)': '#2a3142',
};
for (const [label, hex] of Object.entries(banned)) {
  must(`no legacy color ${label}`, !lc.includes(hex));
}
// Native alert/prompt/confirm are dialog anti-patterns — must not be reintroduced.
must('no native alert() dialogs', !/\balert\s*\(/.test(html));
must('no native prompt() dialogs', !/\bprompt\s*\(/.test(html));
must('no native confirm() dialogs', !/\bconfirm\s*\(/.test(html));
// No grid-background wallpaper (explicit brand rule).
must('no grid-background wallpaper', !lc.includes('repeating-linear-gradient') && !lc.includes('background-image: linear-gradient(to right'));

for (const p of pass) console.log(`  ok   ${p}`);
if (failures.length) {
  console.error('\nATOM brand drift detected:');
  for (const f of failures) console.error(`  FAIL ${f}`);
  console.error(`\n${failures.length} check(s) failed.`);
  process.exit(1);
}
console.log(`\nAll ${pass.length} ATOM brand checks passed (design system v${version.upstreamVersion} · ${version.upstreamCommit}).`);
