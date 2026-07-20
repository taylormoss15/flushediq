/**
 * Domain model for the swing-scoring engine.
 *
 * NOTE: v1 ships the *shell*. The real pose-detection + grading brain is custom
 * work (see spec §9) and lives behind `analyzeSwing`. Here we model the exact
 * shapes the UI consumes and generate believable mock scores so every screen,
 * flow, and paywall is real and navigable today. Swap `analyzeSwing` for the
 * pose pipeline without touching a single screen.
 */

export type PillarKey = 'setup' | 'backswing' | 'impact' | 'tempo';

export const PILLARS: {
  key: PillarKey;
  label: string;
  short: string;
  blurb: string;
}[] = [
  { key: 'setup', label: 'Setup', short: 'Setup', blurb: 'Posture, stance & alignment before the club moves.' },
  { key: 'backswing', label: 'Backswing', short: 'Backswing', blurb: 'Coil & turn — did you load, or just lift?' },
  { key: 'impact', label: 'Impact', short: 'Impact', blurb: 'The strike. Weight forward, hands ahead.' },
  { key: 'tempo', label: 'Tempo & Balance', short: 'Tempo', blurb: 'Rhythm and a held, balanced finish.' },
];

export type Pillars = Record<PillarKey, number>;

export interface Swing {
  id: string;
  profileId: string;
  createdAt: number;
  pillars: Pillars;
  total: number; // 0–400, sum of pillars
  tempoRatio: number; // backswing:downswing, target ~3.0
  impactConfidence: 'high' | 'low'; // Impact is the shakiest to measure (spec §1)
}

export function sumPillars(p: Pillars): number {
  return p.setup + p.backswing + p.impact + p.tempo;
}

/** The single weakest pillar — the free diagnosis that creates the itch. */
export function weakestPillar(p: Pillars): PillarKey {
  return (Object.keys(p) as PillarKey[]).reduce((a, b) => (p[a] <= p[b] ? a : b));
}

export function strongestPillar(p: Pillars): PillarKey {
  return (Object.keys(p) as PillarKey[]).reduce((a, b) => (p[a] >= p[b] ? a : b));
}

export function pillarMeta(key: PillarKey) {
  return PILLARS.find((p) => p.key === key)!;
}

// ── Swing IQ (trailing, repeatable level) ────────────────────────────────────

/**
 * Swing IQ = what you *repeatably* hit, on the same 0–400 axis. Rewards
 * consistency over one lucky swing: a trailing mean of recent swings, nudged
 * down by their spread (a repeatability penalty) so a single great rep moves
 * the needle without spiking it. v1 keeps the math deliberately simple.
 */
export function computeSwingIQ(swings: Swing[]): number {
  if (swings.length === 0) return 0;
  const recent = [...swings].sort((a, b) => b.createdAt - a.createdAt).slice(0, 12);
  const totals = recent.map((s) => s.total);
  const mean = totals.reduce((a, b) => a + b, 0) / totals.length;
  const variance = totals.reduce((a, b) => a + (b - mean) ** 2, 0) / totals.length;
  const std = Math.sqrt(variance);
  // Repeatability factor: consistent players keep more of their average.
  const iq = mean - Math.min(std * 0.45, 40);
  // Early swings shouldn't over-reward — ramp confidence with sample size.
  const ramp = Math.min(1, 0.55 + swings.length * 0.06);
  return Math.max(0, Math.round(iq * ramp));
}

// ── Tier ladder (spec §2) ────────────────────────────────────────────────────

export interface Tier {
  n: number;
  name: string;
  unlock: number;
  tagline: string;
  icon: string; // Ionicons name
  hero: boolean; // gets the big shareable unlock moment
}

export const TIERS: Tier[] = [
  { n: 1, name: 'Range Rookie', unlock: 0, tagline: 'Everyone starts here. Welcome to the range.', icon: 'flag-outline', hero: false },
  { n: 2, name: 'Tee Trainee', unlock: 25, tagline: 'Off the mat, onto the tee.', icon: 'golf-outline', hero: false },
  { n: 3, name: 'Fairway Fledgling', unlock: 55, tagline: 'Finding the short grass.', icon: 'leaf-outline', hero: false },
  { n: 4, name: 'Wedge Wizard', unlock: 90, tagline: 'Touch is becoming a weapon.', icon: 'sparkles-outline', hero: true },
  { n: 5, name: 'Doctor Range', unlock: 130, tagline: 'Reps are your prescription.', icon: 'medkit-outline', hero: false },
  { n: 6, name: 'Par Pioneer', unlock: 175, tagline: 'Pars feel routine now.', icon: 'compass-outline', hero: false },
  { n: 7, name: 'Birdie Bandit', unlock: 220, tagline: 'Stealing strokes from the course.', icon: 'flash-outline', hero: false },
  { n: 8, name: 'Iron Man', unlock: 260, tagline: 'Trophy tier. The crown begins.', icon: 'trophy-outline', hero: true },
  { n: 9, name: 'Swing Sensei', unlock: 300, tagline: 'You could teach this now.', icon: 'school-outline', hero: true },
  { n: 10, name: 'Lord of the Swings', unlock: 350, tagline: 'The apex. G.O.A.T. status.', icon: 'ribbon-outline', hero: true },
];

export function tierForIQ(iq: number): Tier {
  let t = TIERS[0];
  for (const tier of TIERS) if (iq >= tier.unlock) t = tier;
  return t;
}

export function nextTier(iq: number): Tier | null {
  return TIERS.find((t) => t.unlock > iq) ?? null;
}

/** Progress 0–1 through the current tier toward the next. */
export function tierProgress(iq: number): number {
  const cur = tierForIQ(iq);
  const nxt = nextTier(iq);
  if (!nxt) return 1;
  return Math.max(0, Math.min(1, (iq - cur.unlock) / (nxt.unlock - cur.unlock)));
}

// ── Mock analysis (placeholder for the real pose pipeline) ───────────────────

let seed = 0x1a2b3c;
function rand(): number {
  // Deterministic LCG so the demo is stable across reloads within a session.
  seed = (seed * 1664525 + 1013904223) % 0xffffffff;
  return seed / 0xffffffff;
}

function around(center: number, spread: number): number {
  const v = center + (rand() - 0.5) * 2 * spread;
  return Math.max(8, Math.min(99, Math.round(v)));
}

export interface AnalyzeOptions {
  /** Skill anchor 0–1: a child or a rookie centers lower. */
  skill?: number;
  /** Force Impact to read as the weak link (used for the demo swing). */
  weakImpact?: boolean;
}

/**
 * Stand-in for the pose-detection + grading engine. Produces a plausible,
 * internally-consistent swing. Setup & Tempo grade cleanest from 2D video;
 * Impact is the noisiest, so it sometimes returns low confidence (spec §1).
 */
export function analyzeSwing(
  profileId: string,
  now: number,
  opts: AnalyzeOptions = {},
): Swing {
  const skill = opts.skill ?? 0.62;
  const base = 32 + skill * 55;

  const setup = around(base + 8, 12);
  const backswing = around(base + 2, 14);
  const impact = opts.weakImpact ? around(base - 22, 8) : around(base - 6, 16);
  const tempo = around(base + 6, 13);

  const pillars: Pillars = { setup, backswing, impact, tempo };
  const tempoRatio = 2.2 + rand() * 1.4;
  const impactConfidence: Swing['impactConfidence'] = rand() < 0.28 ? 'low' : 'high';

  return {
    id: `sw_${now.toString(36)}_${Math.floor(rand() * 1e6).toString(36)}`,
    profileId,
    createdAt: now,
    pillars,
    total: sumPillars(pillars),
    tempoRatio,
    impactConfidence,
  };
}

/** Seed a realistic history so a fresh demo profile already has a Swing IQ. */
export function seedHistory(profileId: string, count: number, skill: number, now: number): Swing[] {
  const out: Swing[] = [];
  for (let i = 0; i < count; i++) {
    const t = now - (count - i) * 1000 * 60 * 60 * 20; // ~20h apart
    out.push(analyzeSwing(profileId, t, { skill: skill + (rand() - 0.5) * 0.1 }));
  }
  return out;
}
