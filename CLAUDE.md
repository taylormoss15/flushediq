@AGENTS.md

# Flushed IQ — quick orientation

Golf swing–scoring app. Expo SDK 54 + expo-router + Reanimated 4. See `README.md`
for the full map. Key facts:

- **Design tokens live in `src/theme`.** All text goes through `<Txt>`; never
  hardcode colors/spacing — import from `@/theme`. Score bands (red/amber/green
  via `scoreColor`) are load-bearing, not decorative.
- **The scoring engine is one function:** `analyzeSwing()` in `src/lib/scoring.ts`.
  It's a mock; the whole UI consumes the `Swing` shape it returns. Swap its body
  for the real pose pipeline without touching screens.
- **State:** `src/store/app.ts` (zustand + AsyncStorage). Free/paid is the
  `subscription` flag; `isPaid()` gates Train, drills, and family profiles.
- **Routes:** `app/` (expo-router). Five tabs under `app/(tabs)/`.

Verify changes with `npx tsc --noEmit` and `npx expo export --platform ios`.
