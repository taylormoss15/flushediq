# Flushed IQ ⛳️

A golf swing–scoring app. Film a swing, get four honest sub-scores and one number
out of 400, and a **Swing IQ** that rewards the swing you can *repeat*. Diagnosis
is free; the fix is paid.

This repo is **v1 of the app shell** — every screen, flow, navigation path, and
the paywall are built, real, and navigable, running on a mock scoring engine.
The one piece that is deliberately *stubbed* is the pose-detection + grading
brain (see [The one seam that matters](#the-one-seam-that-matters)).

Built with **Expo (SDK 54) + expo-router + React Native + Reanimated 4**.

> **Why SDK 54?** The public **Expo Go** app (what you scan the QR with) only
> supports the latest *released* SDK, currently 54. Pinning the project to 54
> means it runs in stock Expo Go on a phone with **zero** custom build. Bump the
> whole dependency set together if/when you move to a dev build.

---

## Run it

```bash
npm install
npx expo start        # then press i / a, or scan the QR with Expo Go
```

Type-check and bundle-check:

```bash
npx tsc --noEmit
npx expo export --platform ios   # full Metro bundle, catches everything
```

> Fonts (Sora + Inter) are bundled locally via `@expo-google-fonts` — no runtime
> network needed.

---

## What's built (mapped to the spec)

| Spec | Where |
|------|-------|
| §7 Onboarding — phone-only OTP | `app/onboarding/` (welcome → phone → verify) |
| §7 Sample/demo swing before first real swing | Welcome "Watch a sample score", `generateSample()` |
| §1 Capture — **both** views (face-on + DTL) as a hard gate | `app/capture.tsx` (intro → face-on → DTL → analyzing) |
| §1 Swing Score /400, four pillars ×100 | `app/score/[id].tsx` + `src/lib/scoring.ts` |
| §1 Impact low-confidence flag | `Swing.impactConfidence`, surfaced in `PillarRow` |
| §3 Free diagnosis, weak link named | Score screen; `weakestPillar()` |
| §3 The two CTA buttons (improve / decline) | Score screen |
| §3 A/B tease of the weak link | `teaseWeakLink` flag in the store |
| §2 Swing IQ (trailing, repeatable) | `computeSwingIQ()` |
| §2 The 10-tier ladder + hero badges | `TIERS`, `app/tiers.tsx`, `TierBadge` |
| §3 Stripe web checkout paywall | `app/paywall.tsx` (mock unlock) |
| §4 Family / multi-profile (paid) | `app/add-child.tsx`, profile switcher |
| §5 COPPA-aware data model | parent-owns-child in the store; no minor ad-tracking copy |
| §6 Swing Basics (free) + Drills (paid), by pillar | `app/(tabs)/basics.tsx`, `app/(tabs)/train.tsx`, `src/lib/content.ts` |
| §8 Five bottom tabs | `app/(tabs)/` + `src/components/TabBar.tsx` |
| Clubhouse — leaderboards / virality | `app/(tabs)/clubhouse.tsx` |

---

## The one seam that matters

Per spec §9, Rork/this shell frames the house; it does **not** build the
swing-grading brain. Pose detection and scoring are custom work. The entire
scoring surface funnels through **one function**:

```ts
// src/lib/scoring.ts
export function analyzeSwing(profileId, now, opts): Swing
```

Today it returns believable mock scores so every screen is alive. **Swap its body
for the real pose pipeline (e.g. MediaPipe / a vision model over the two video
views) and nothing else has to change** — the `Swing` shape is what the whole UI
consumes:

```ts
interface Swing {
  pillars: { setup; backswing; impact; tempo };  // each 0–100
  total: number;                                   // 0–400
  tempoRatio: number;                              // backswing:downswing
  impactConfidence: 'high' | 'low';                // flag noisy Impact (§1)
}
```

Prove the pose pipeline on a handful of real swings *first* (spec §9) — if the
landmarks are jumpy, the scores feel random and the thesis wobbles. The camera
capture in `app/capture.tsx` is simulated; drop `expo-camera`'s `<CameraView>`
in where the comment marks it and record the two clips there.

---

## Architecture

```
app/                       # expo-router file routes
  _layout.tsx              # fonts, providers, splash gate, stack
  index.tsx                # auth gate → onboarding or tabs
  onboarding/              # phone-only signup
  capture.tsx              # two-view capture flow (simulated camera)
  score/[id].tsx           # the pivotal result + conversion screen
  paywall.tsx              # the treatment gate
  tiers.tsx                # the 10-tier ladder
  add-child.tsx            # family profiles (paid)
  basics/[pillar].tsx      # free "model" content
  drill/[id].tsx           # paid drill detail
  (tabs)/                  # Swing IQ · Basics · Train · Clubhouse · Profile
src/
  theme/                   # colors, type ramp, spacing, radii, shadows
  components/              # design-system primitives (Txt, Button, ScoreRing…)
  lib/scoring.ts           # domain model + tiers + Swing IQ math + mock engine
  lib/content.ts           # Swing Basics + drills, by pillar
  store/app.ts             # zustand + AsyncStorage persistence
```

### Design system
Dark-first "fairway at dusk" palette in `src/theme`. One vivid brand green
carries the app; gold is reserved for badges / pro moments. **Score bands
(red → amber → green) are load-bearing** — a weak pillar must read red at a
glance, because per §3 the weak link has to name itself. All text goes through
`<Txt>`; all color/spacing/type comes from tokens — change the brand in one file.

### State
`src/store/app.ts` (zustand, persisted). Free vs. paid is a single
`subscription` flag; family profiles are sub-profiles under the owner. Swings,
Swing IQ, and tiers are all derived from the persisted swing history.

---

## Notes for the next tool picking this up

- **Content is placeholder.** The Swing Basics and drills in `src/lib/content.ts`
  are safe, universal fundamentals written to prove the structure. Per spec §6,
  ship pro-authored / pro-vetted content — pour it into the same shapes.
- **Tier thresholds are placeholders** (`TIERS` in `scoring.ts`). The *shape*
  (front-loaded, apex ~350+) is the decision; calibrate the numbers against real
  user data.
- **Payments are mocked.** `paywall.tsx` flips the flag locally; wire it to
  Stripe web checkout and capture email there (§7).
- **Auth is mocked.** OTP verify accepts any 6 digits; wire to a real SMS
  provider and rate-limit per number/device from day one (§7).
