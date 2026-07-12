# ATOM Design System — Adoption Record (ATOM SalesOS · ATOMLead)

**Design system:** ATOM + Nirmata Holdings Brand & Design Standard
**Upstream version:** v2.2.2 · commit `4dc80b9`
**Applied to:** `ATOMLeadGen.html` (single-file static app, Vercel-hosted)
**Product:** ATOM SalesOS · **Endorsement:** *ATOM, a Nirmata Holdings company*
**Adoption state:** pilot (branch `feat/atom-design-system-v1`)
**Machine-readable metadata:** [`ATOM_DESIGN_SYSTEM_VERSION.json`](../ATOM_DESIGN_SYSTEM_VERSION.json)

---

## 1. Scope & what changed

This app was a single self-contained HTML file ("Nirmata Sales Intelligence
Platform") — a live sales-call intelligence console with a lead-transfer
approval flow. The canonical ATOM identity was applied **in place**, preserving
every workflow, content block, and the existing route.

### Identity & tokens
- **Canonical teal `#00F0DF`** installed as `--teal-core` with the full ladder
  (`--teal-bright #5cf7ec`, `--teal-dim #00b6ab`, `--teal-deep #00766e`).
- **Dark-first** layered near-black surface stack anchored on `#050607`
  (never flat black). Complete, elegant **light theme** available via the header
  toggle (warm-neutral paper).
- **Typography:** Cabinet Grotesk (display) · Satoshi (body) · JetBrains Mono
  (data/metrics), loaded from Fontshare/Google with `display=swap` and a
  metric-matched fallback stack.
- **Motion:** ATOM signature easing `cubic-bezier(0.16,1,0.3,1)`; the orbital
  mark's traveling electron animates only while an agent is live.
- 4px spacing system, canonical radius scale, elevation via layered
  lightness + soft shadow.

### Brand
- Official **orbital mark** (nucleus + three 60°-offset orbits + one traveling
  electron) rendered inline as the header lockup and favicon. Nucleus/electron
  carry the identity teal; orbits stay neutral (no recolor/gradient/stretch).
- Product name standardized to **ATOM SalesOS**; **"ATOM, a Nirmata Holdings
  company"** endorsement in the header and footer.

### Product-accent governance (one accent per surface)
- SalesOS is an **owned** surface, so product accents use canonical **Iris
  `#C084FC`** (`data-product="sales-os"` swaps `--accent`).
- **Shared ATOM identity always stays teal:** orbital mark, the LIVE badge's
  live-state glow, the AI-state "listening" dot, and the transcript agent
  accent are teal, never Iris.
- **Traffic-light chrome only where meaningful:** used solely on the live
  transcript "console" window (`live-transcript.log`); the LIVE badge and
  status dots use functional traffic-light *semantics* (green = live), not
  decorative window dots.

### Agent behavior → approval + evidence
- The transfer **approval gate** is now an accessible confirmation dialog
  showing an evidence summary before a consequential action; decline is
  confirmed; notes are captured in a proper form (not `prompt()`).
- An **Agent Activity & Evidence** panel records every approval, note, and
  decision with timestamps (audit trail).
- An **AI-state chip** communicates honest agent status
  (listening → analyzing → needs approval → complete).

### Accessibility & states
- Skip link, semantic landmarks/headings, visible focus rings, `aria-live`
  regions (transcript, status, evidence, toasts), progressbar roles with live
  `aria-valuenow`, focus-trapped modal with Escape + focus return.
- Native `alert()`/`prompt()`/`confirm()` (dialog anti-patterns) removed in
  favor of accessible in-page dialogs and toasts.
- `prefers-reduced-motion` and `forced-colors` honored; 44px touch targets.

### Low-risk fixes surfaced
- **Route:** added [`vercel.json`](../vercel.json) `cleanUrls` + a `/` → 
  `/ATOMLeadGen.html` rewrite so the deployment root no longer 404s. The
  original `/ATOMLeadGen.html` route is unchanged.
- **Mobile:** single-column reflow at ≤1024px, single-column metrics + full-width
  buttons at ≤560px, `viewport-fit=cover` + safe-area insets for the floating
  demo panel, no horizontal overflow at 320px.
- **Runtime:** replaced blocking native dialogs; guarded progressbar aria state.

---

## 2. Sync method (how to update)

The app is a **single static HTML file with no build toolchain**. The canonical
source is a Next.js app whose components ship as CSS modules with `'use client'`
directives and `@/lib/cn` imports — it **cannot be imported** here without a
bundler. Tokens are therefore **inlined (mirrored verbatim)**, not imported.

To re-sync to a newer upstream commit:
1. Open the upstream `src/app/globals.css` and `src/tokens/*.ts` at the target
   commit.
2. Re-mirror the token values (teal ladder, surfaces, type, motion, radius,
   spacing, traffic-light chrome) into the `<style>` block of
   `ATOMLeadGen.html`.
3. Bump `upstreamVersion` / `upstreamCommit` in
   `ATOM_DESIGN_SYSTEM_VERSION.json` **and** the `<meta>` tags + footer of
   `ATOMLeadGen.html`.
4. Run `npm run validate` (drift guard + tests) before opening a PR.

---

## 3. Drift guard

`scripts/check-brand.mjs` (`npm run check:brand`) fails the build if the
canonical identity is missing (teal ladder, `#050607` base, canonical fonts,
signature easing, endorsement, orbital mark, AI-state, evidence trail, version
parity) **or** if the pre-adoption palette / native-dialog anti-patterns /
grid-background wallpaper are reintroduced. `npm test` (`node --test`) adds
structural, accessibility, content-preservation, and version-parity assertions.

---

## 4. Rollback

All changes are **additive/visual** and confined to `feat/atom-design-system-v1`.
No data model, API, route contract, auth, or business logic was touched.

- **Full rollback:** revert the branch merge, or restore the previous
  `ATOMLeadGen.html` from `main`.
- **Deployment rollback:** remove `vercel.json` to return to zero-config static
  serving (the `/ATOMLeadGen.html` route works either way).
- No migration or data backfill is involved — rollback is purely presentational.

---

## 5. QA

See the PR description for the desktop/mobile QA matrix and validation output.
Local gates: `npm run validate`.
