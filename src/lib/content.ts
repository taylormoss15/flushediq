/**
 * Content: Swing Basics (the free "model") and Drills (the paid "prescription").
 * Both are organized by the four pillars so the loop closes:
 *   score low on Backswing → read the Backswing model → do the Backswing drill → re-score.
 *
 * These are universal, non-controversial fundamentals written as placeholder
 * copy. Per spec §6 the shipping content should be authored/vetted by a
 * teaching pro — treat this as the structure to pour that into.
 */

import type { PillarKey } from './scoring';

export interface BasicsSection {
  heading: string;
  body: string;
}

export interface Basics {
  pillar: PillarKey;
  minutes: number;
  intro: string;
  sections: BasicsSection[];
  checklist: string[];
}

export const BASICS: Record<PillarKey, Basics> = {
  setup: {
    pillar: 'setup',
    minutes: 3,
    intro:
      'Nothing in the swing is more fixable — or more overlooked — than the two seconds before the club moves. Great setup makes a good swing easy and a bad swing survivable.',
    sections: [
      { heading: 'Posture & spine tilt', body: 'Hinge from the hips, not the waist. Let your arms hang under your shoulders and keep a long, athletic spine. Too much rounding and the shoulders can’t turn; too upright and you stand up out of the shot.' },
      { heading: 'Stance width', body: 'For a mid-iron, the insides of your feet sit about shoulder-width apart. Wide enough to stay balanced through the finish, narrow enough to turn freely. It widens slightly for driver, narrows for wedges.' },
      { heading: 'Alignment', body: 'Feet, hips and shoulders run parallel to the target line — like train tracks, with the ball on the far rail. Most amateurs aim the body at the target and the ball leaks right. Aim the lines, not the eyes.' },
      { heading: 'Ball position', body: 'Middle of the stance for wedges, creeping forward toward the lead heel for longer clubs. Consistent ball position is the quiet key to consistent contact.' },
    ],
    checklist: ['Hinge from the hips', 'Feet ~shoulder-width', 'Body parallel to target line', 'Ball position matched to the club'],
  },
  backswing: {
    pillar: 'backswing',
    minutes: 4,
    intro:
      'The backswing has one job: store energy by turning, not by lifting. Load, don’t lift — that’s the whole sentence.',
    sections: [
      { heading: 'Turn, don’t lift', body: 'Power comes from rotating your chest away from the target, coiling against the resistance of your lower body. Arms that lift without a shoulder turn make a steep, weak, over-the-top move.' },
      { heading: 'Low and wide takeaway', body: 'The first move is a one-piece sweep — hands, arms and chest moving together, clubhead staying low and wide. Snatching the club inside with the hands wrecks the sequence before it starts.' },
      { heading: 'Stay centered', body: 'Rotate around a stable head. A little movement is fine; sliding off the ball (a sway) is not. Turn in a barrel, don’t drift out of it.' },
    ],
    checklist: ['Chest turns away from target', 'One-piece takeaway, low & wide', 'Coil against a stable lower body', 'Head stays centered'],
  },
  impact: {
    pillar: 'impact',
    minutes: 4,
    intro:
      'Impact is the only moment the ball actually cares about. Everything before it is setup for this quarter-second: weight forward, hips open, hands leading.',
    sections: [
      { heading: 'Weight forward', body: 'By impact, most of your pressure has shifted onto the lead foot. Hanging back is the number-one amateur miss — it adds loft, thins strikes and kills compression.' },
      { heading: 'Hips open', body: 'The lower body leads the downswing and the hips are already rotating open toward the target at impact. This clears room for the arms to swing through instead of getting stuck behind you.' },
      { heading: 'Hands ahead (shaft lean)', body: 'The hands lead the clubhead into the ball, so the shaft leans slightly toward the target. That’s ball-then-turf contact and the crisp strike you’re chasing.' },
    ],
    checklist: ['Pressure shifted to lead side', 'Hips rotating open', 'Hands ahead of the ball', 'Ball first, then turf'],
  },
  tempo: {
    pillar: 'tempo',
    minutes: 3,
    intro:
      'Tempo is the most measurable thing on a phone and the fastest way for a beginner to feel improvement. Smooth is not slow — smooth is sequenced.',
    sections: [
      { heading: 'The 3-to-1 ratio', body: 'On tour the backswing takes roughly three times as long as the downswing. You don’t count it — you feel it. A rushed transition from the top is where tempo (and contact) falls apart.' },
      { heading: 'Balance through the ball', body: 'A swing you can’t stay balanced through is a swing swinging too hard. Keep your center stable so the ground can give energy back.' },
      { heading: 'Hold the finish', body: 'Finish tall, facing the target, weight on the lead foot — and hold it for a two-count. If you can pose the finish, you controlled the whole swing. If you stumble, dial it back.' },
    ],
    checklist: ['Backswing ~3× the downswing', 'Unhurried transition', 'Stable center', 'Balanced finish, held for two'],
  },
};

export interface Drill {
  id: string;
  pillar: PillarKey;
  title: string;
  minutes: number;
  level: 'Starter' | 'Builder' | 'Sharpener';
  fixes: string; // the "why" — what weak sub-score this raises
  steps: string[];
}

export const DRILLS: Record<PillarKey, Drill[]> = {
  setup: [
    { id: 'setup-mirror', pillar: 'setup', title: 'Mirror Posture Reset', minutes: 5, level: 'Starter', fixes: 'Rebuilds spine tilt and hip hinge so every swing starts from the same athletic base.', steps: ['Stand tall, club across your thighs.', 'Push hips back until the club slides down to the top of your kneecaps.', 'Let arms hang; add a soft knee flex.', 'Freeze and photograph it. That’s your address — match it every time.'] },
    { id: 'setup-rails', pillar: 'setup', title: 'Train-Track Alignment', minutes: 6, level: 'Builder', fixes: 'Cures aiming the body at the target, which quietly pushes shots offline.', steps: ['Lay one alignment stick on the ground for the ball-to-target line.', 'Lay a second parallel stick along your toes.', 'Set feet, knees, hips and shoulders parallel to the toe line.', 'Hit five balls checking the lines reset between each.'] },
  ],
  backswing: [
    { id: 'back-onepiece', pillar: 'backswing', title: 'One-Piece Takeaway Gate', minutes: 6, level: 'Starter', fixes: 'Stops the hands snatching the club inside — the root of an over-the-top move.', steps: ['Place a headcover just outside the ball on the target line.', 'Take the club back low and wide, missing the headcover to the inside.', 'Pause when the shaft is parallel to the ground — it should point at the target line.', 'Repeat slowly ten times, then blend into a full turn.'] },
    { id: 'back-coil', pillar: 'backswing', title: 'Wall-Turn Coil', minutes: 5, level: 'Builder', fixes: 'Trades an arm-lift for a real shoulder turn, storing power against the lower body.', steps: ['Stand in your posture with your trail hip a few inches off a wall.', 'Turn your chest until your lead shoulder is under your chin.', 'Keep the trail hip touching the wall — that’s coil, not sway.', 'Feel the stretch across your back; that’s stored energy.'] },
  ],
  impact: [
    { id: 'impact-pump', pillar: 'impact', title: 'Lead-Side Pressure Pump', minutes: 6, level: 'Starter', fixes: 'Fixes hanging back by training the weight shift onto the lead foot before you swing.', steps: ['Take your setup, then make three slow pumps to the top.', 'On each pump, feel pressure move into your lead foot as you start down.', 'On the fourth, swing through and hold a finish with weight fully forward.', 'Small swings first — quality of shift over speed.'] },
    { id: 'impact-lean', pillar: 'impact', title: 'Shaft-Lean Punch', minutes: 7, level: 'Sharpener', fixes: 'Builds hands-ahead impact for ball-first, compressed contact.', steps: ['Make half swings to a low, punchy finish at chest height.', 'Feel the hands lead the clubhead into the ball.', 'Look for a small divot starting after the ball.', 'Ten reps; grow the swing only once contact is crisp.'] },
  ],
  tempo: [
    { id: 'tempo-count', pillar: 'tempo', title: 'Three-to-One Count', minutes: 5, level: 'Starter', fixes: 'Installs the tour tempo ratio so transition stops rushing.', steps: ['Say “one-two-three” going back, “one” coming down.', 'Match the swing to the count, not the count to the swing.', 'Start at half speed and let it grow naturally.', 'Hit ten balls keeping the exact same cadence.'] },
    { id: 'tempo-finish', pillar: 'tempo', title: 'Hold-Your-Finish', minutes: 4, level: 'Builder', fixes: 'Improves balance and finish stability — a held finish means a controlled swing.', steps: ['Swing at 80% effort, no more.', 'Finish tall, chest to target, weight on the lead foot.', 'Hold the pose for a slow two-count without a wobble.', 'If you stumble, take 10% off until you can hold every one.'] },
  ],
};

export function drillsForPillar(p: PillarKey): Drill[] {
  return DRILLS[p];
}

export function drillById(id: string): Drill | undefined {
  return Object.values(DRILLS).flat().find((d) => d.id === id);
}
