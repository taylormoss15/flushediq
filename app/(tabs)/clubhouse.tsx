import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button, Card, Screen, SectionHeader, Txt } from '@/components';
import { palette, radius, space, TAB_SCROLL_PAD } from '@/theme';
import { tierForIQ } from '@/lib/scoring';
import { useApp, useSwingIQ } from '@/store/app';

interface Row {
  id: string;
  name: string;
  iq: number;
  you?: boolean;
}

const FRIENDS: Omit<Row, 'you'>[] = [
  { id: 'f1', name: 'Marcus T.', iq: 341 },
  { id: 'f2', name: 'Dad', iq: 298 },
  { id: 'f3', name: 'Priya K.', iq: 264 },
  { id: 'f5', name: 'Coach Ray', iq: 372 },
  { id: 'f6', name: 'Jordan', iq: 187 },
  { id: 'f7', name: 'Sam W.', iq: 152 },
];

export default function Clubhouse() {
  const [scope, setScope] = useState<'friends' | 'global'>('friends');
  const profile = useApp((s) => s.activeProfile());
  const myIQ = useSwingIQ();

  const rows: Row[] = [
    ...FRIENDS,
    { id: profile?.id ?? 'me', name: profile?.name === 'You' ? 'You' : (profile?.name ?? 'You'), iq: myIQ, you: true },
  ].sort((a, b) => b.iq - a.iq);

  const myRank = rows.findIndex((r) => r.you) + 1;
  const podium = rows.slice(0, 3);

  return (
    <Screen scroll edgeBottom contentStyle={{ paddingBottom: TAB_SCROLL_PAD }}>
      <View style={styles.header}>
        <Txt variant="h2">Clubhouse</Txt>
        <Pressable style={styles.iconBtn} hitSlop={8}>
          <Ionicons name="person-add-outline" size={18} color={palette.text} />
        </Pressable>
      </View>

      {/* Scope toggle */}
      <View style={styles.toggle}>
        {(['friends', 'global'] as const).map((s) => (
          <Pressable key={s} onPress={() => setScope(s)} style={[styles.toggleBtn, scope === s && styles.toggleOn]}>
            <Txt variant="smallMed" color={scope === s ? palette.textInverse : palette.textDim}>
              {s === 'friends' ? 'Friends' : 'Global'}
            </Txt>
          </Pressable>
        ))}
      </View>

      {/* Podium */}
      <Animated.View entering={FadeInDown.duration(450)} style={styles.podium}>
        {[podium[1], podium[0], podium[2]].map((r, i) => {
          if (!r) return <View key={i} style={{ flex: 1 }} />;
          const place = r === podium[0] ? 1 : r === podium[1] ? 2 : 3;
          const h = place === 1 ? 108 : place === 2 ? 84 : 68;
          const c = place === 1 ? palette.gold : place === 2 ? '#C9D2CC' : '#CD8B5A';
          return (
            <View key={r.id} style={styles.podCol}>
              <View style={[styles.podAvatar, { borderColor: c }]}>
                <Txt variant="title" color={r.you ? palette.brand : palette.text}>
                  {r.name[0]}
                </Txt>
                {place === 1 && <Ionicons name="trophy" size={16} color={palette.gold} style={styles.crown} />}
              </View>
              <Txt variant="smallMed" numberOfLines={1} style={{ maxWidth: 84 }}>
                {r.you ? 'You' : r.name}
              </Txt>
              <Txt variant="caption" faint>
                {r.iq}
              </Txt>
              <LinearGradient
                colors={[c + '44', c + '11']}
                style={[styles.podBar, { height: h }]}
              >
                <Txt variant="h3" color={c}>
                  {place}
                </Txt>
              </LinearGradient>
            </View>
          );
        })}
      </Animated.View>

      {/* Your rank strip */}
      <Card style={styles.myRank} tone="top">
        <Txt variant="title" brand>
          #{myRank}
        </Txt>
        <View style={{ flex: 1, marginLeft: space.base }}>
          <Txt variant="smallMed">Your rank {scope === 'friends' ? 'among friends' : 'globally'}</Txt>
          <Txt variant="caption" faint>
            {tierForIQ(myIQ).name} · {myIQ} Swing IQ
          </Txt>
        </View>
        <Button label="Share" icon="share-social" small full={false} variant="secondary" onPress={() => {}} />
      </Card>

      {/* Full list */}
      <SectionHeader title="Leaderboard" style={{ marginTop: space.xl }} />
      <Card padded={false}>
        {rows.map((r, i) => (
          <View key={r.id}>
            {i > 0 && <View style={styles.sep} />}
            <View style={[styles.row, r.you && styles.rowYou]}>
              <Txt variant="smallMed" faint style={styles.rank}>
                {i + 1}
              </Txt>
              <View style={[styles.rowAvatar, r.you && { backgroundColor: palette.brand }]}>
                <Txt variant="smallMed" color={r.you ? palette.textInverse : palette.text}>
                  {r.name[0]}
                </Txt>
              </View>
              <View style={{ flex: 1 }}>
                <Txt variant="bodyMed">{r.you ? 'You' : r.name}</Txt>
                <Txt variant="caption" faint>
                  {tierForIQ(r.iq).name}
                </Txt>
              </View>
              <Txt variant="h3" color={r.you ? palette.brand : palette.text}>
                {r.iq}
              </Txt>
            </View>
          </View>
        ))}
      </Card>

      <View style={styles.invite}>
        <Button label="Invite friends" icon="person-add" variant="secondary" onPress={() => {}} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: space.base },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: palette.surfaceHi,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggle: {
    flexDirection: 'row',
    backgroundColor: palette.surface,
    borderRadius: radius.pill,
    padding: 4,
    borderWidth: 1,
    borderColor: palette.border,
  },
  toggleBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: radius.pill },
  toggleOn: { backgroundColor: palette.brand },
  podium: { flexDirection: 'row', alignItems: 'flex-end', gap: space.sm, marginTop: space.xl },
  podCol: { flex: 1, alignItems: 'center', gap: 4 },
  podAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: palette.surfaceHi,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  crown: { position: 'absolute', top: -14 },
  podBar: {
    width: '100%',
    borderTopLeftRadius: radius.md,
    borderTopRightRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  myRank: { flexDirection: 'row', alignItems: 'center', marginTop: space.xl },
  sep: { height: 1, backgroundColor: palette.border, marginLeft: 58 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: space.md, paddingHorizontal: space.base },
  rowYou: { backgroundColor: palette.brand + '10' },
  rank: { width: 22 },
  rowAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: palette.surfaceTop,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: space.md,
  },
  invite: { marginTop: space.lg },
});
