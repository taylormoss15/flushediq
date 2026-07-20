import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMemo } from 'react';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  analyzeSwing,
  computeSwingIQ,
  seedHistory,
  type Swing,
} from '@/lib/scoring';

export type ProfileKind = 'adult' | 'child';

export interface Profile {
  id: string;
  name: string;
  kind: ProfileKind;
  /** Skill anchor 0–1 used by the mock engine. */
  skill: number;
  isOwner: boolean;
}

const GUEST_PROFILE_ID = 'guest';

interface AppState {
  hydrated: boolean;
  onboarded: boolean;
  phone: string | null;
  subscription: 'free' | 'paid';
  /** Recommended A/B dial (spec §3): tease that a weak link exists. */
  teaseWeakLink: boolean;

  profiles: Profile[];
  activeProfileId: string;
  swings: Swing[];

  // ── actions ──
  completeOnboarding: (phone: string) => void;
  captureSwing: (opts?: { weakImpact?: boolean }) => string;
  generateSample: () => string;
  setSubscription: (s: 'free' | 'paid') => void;
  addChild: (name: string, skill: number) => string;
  setActiveProfile: (id: string) => void;
  removeProfile: (id: string) => void;
  resetAll: () => void;

  // ── selectors (call as functions) ──
  activeProfile: () => Profile;
  profileSwings: (id?: string) => Swing[];
  swingById: (id: string) => Swing | undefined;
  swingIQ: (id?: string) => number;
  isPaid: () => boolean;
}

function now() {
  // Date.now is available at runtime in the app (only the workflow sandbox forbids it).
  return Date.now();
}

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      onboarded: false,
      phone: null,
      subscription: 'free',
      teaseWeakLink: true,

      profiles: [],
      activeProfileId: '',
      swings: [],

      completeOnboarding: (phone) => {
        const owner: Profile = {
          id: `p_${now().toString(36)}`,
          name: 'You',
          kind: 'adult',
          skill: 0.6,
          isOwner: true,
        };
        // Seed a light history so the home tab has a living Swing IQ + trend.
        const history = seedHistory(owner.id, 6, owner.skill, now());
        set({
          onboarded: true,
          phone,
          profiles: [owner],
          activeProfileId: owner.id,
          swings: history,
        });
      },

      captureSwing: (opts) => {
        const p = get().activeProfile();
        const swing = analyzeSwing(p.id, now(), { skill: p.skill, weakImpact: opts?.weakImpact });
        set((s) => ({ swings: [...s.swings, swing] }));
        return swing.id;
      },

      generateSample: () => {
        // A pre-account "wow" swing — weak Impact so the weak-link story lands.
        const swing = analyzeSwing(GUEST_PROFILE_ID, now(), { skill: 0.66, weakImpact: true });
        set((s) => ({ swings: [...s.swings.filter((x) => x.profileId !== GUEST_PROFILE_ID), swing] }));
        return swing.id;
      },

      setSubscription: (subscription) => set({ subscription }),

      addChild: (name, skill) => {
        const child: Profile = {
          id: `p_${now().toString(36)}_${Math.floor(Math.random() * 1e4)}`,
          name,
          kind: 'child',
          skill,
          isOwner: false,
        };
        const history = seedHistory(child.id, 4, skill, now());
        set((s) => ({ profiles: [...s.profiles, child], swings: [...s.swings, ...history] }));
        return child.id;
      },

      setActiveProfile: (id) => set({ activeProfileId: id }),

      removeProfile: (id) =>
        set((s) => {
          const target = s.profiles.find((p) => p.id === id);
          if (!target || target.isOwner) return {} as Partial<AppState>;
          const profiles = s.profiles.filter((p) => p.id !== id);
          const activeProfileId =
            s.activeProfileId === id ? profiles.find((p) => p.isOwner)!.id : s.activeProfileId;
          return { profiles, activeProfileId, swings: s.swings.filter((sw) => sw.profileId !== id) };
        }),

      resetAll: () =>
        set({
          onboarded: false,
          phone: null,
          subscription: 'free',
          profiles: [],
          activeProfileId: '',
          swings: [],
        }),

      activeProfile: () => {
        const s = get();
        return s.profiles.find((p) => p.id === s.activeProfileId) ?? s.profiles[0];
      },

      profileSwings: (id) => {
        const s = get();
        const pid = id ?? s.activeProfileId;
        return s.swings
          .filter((sw) => sw.profileId === pid)
          .sort((a, b) => b.createdAt - a.createdAt);
      },

      swingById: (id) => get().swings.find((sw) => sw.id === id),

      swingIQ: (id) => computeSwingIQ(get().profileSwings(id)),

      isPaid: () => get().subscription === 'paid',
    }),
    {
      name: 'flushediq-store-v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        onboarded: s.onboarded,
        phone: s.phone,
        subscription: s.subscription,
        teaseWeakLink: s.teaseWeakLink,
        profiles: s.profiles,
        activeProfileId: s.activeProfileId,
        swings: s.swings,
      }),
      onRehydrateStorage: () => () => {
        // Fires once AsyncStorage has been read back (or immediately if empty).
        useApp.setState({ hydrated: true });
      },
    },
  ),
);

/**
 * Selecting a freshly-derived array inside a zustand selector trips
 * useSyncExternalStore (a new reference every render reads as a change). These
 * hooks select the *stable* raw slices and derive with useMemo instead.
 */
export function useProfileSwings(profileId?: string): Swing[] {
  const swings = useApp((s) => s.swings);
  const activeId = useApp((s) => s.activeProfileId);
  const pid = profileId ?? activeId;
  return useMemo(
    () =>
      swings
        .filter((sw) => sw.profileId === pid)
        .sort((a, b) => b.createdAt - a.createdAt),
    [swings, pid],
  );
}

export function useSwingIQ(profileId?: string): number {
  const list = useProfileSwings(profileId);
  return useMemo(() => computeSwingIQ(list), [list]);
}
