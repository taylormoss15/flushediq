import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Card, Chip, Screen, SectionHeader, Txt } from '@/components';
import { palette, radius, space, TAB_SCROLL_PAD } from '@/theme';
import { tierForIQ } from '@/lib/scoring';
import { useApp } from '@/store/app';

export default function Profile() {
  const router = useRouter();
  const profiles = useApp((s) => s.profiles);
  const activeId = useApp((s) => s.activeProfileId);
  const setActive = useApp((s) => s.setActiveProfile);
  const isPaid = useApp((s) => s.isPaid());
  const phone = useApp((s) => s.phone);
  const resetAll = useApp((s) => s.resetAll);
  const swingIQOf = useApp((s) => s.swingIQ);

  const signOut = () => {
    resetAll();
    router.replace('/onboarding');
  };

  const addChild = () => (isPaid ? router.push('/add-child') : router.push('/paywall'));

  const prettyPhone = phone ? `+1 (${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)}` : '—';

  return (
    <Screen scroll edgeBottom contentStyle={{ paddingBottom: TAB_SCROLL_PAD }}>
      <View style={styles.header}>
        <Txt variant="h2">Profile</Txt>
        <Pressable style={styles.iconBtn} hitSlop={8} onPress={() => router.push('/paywall')}>
          <Ionicons name="settings-outline" size={18} color={palette.text} />
        </Pressable>
      </View>

      {/* Profiles */}
      <SectionHeader title="Who's swinging" />
      <View style={{ gap: space.md }}>
        {profiles.map((p, i) => {
          const iq = swingIQOf(p.id);
          const tier = tierForIQ(iq);
          const active = p.id === activeId;
          return (
            <Animated.View key={p.id} entering={FadeInDown.delay(i * 60)}>
              <Pressable onPress={() => setActive(p.id)}>
                <Card style={StyleSheet.flatten([styles.profileCard, active && styles.profileActive])}>
                  <View style={[styles.avatar, p.kind === 'child' && styles.avatarChild]}>
                    <Txt variant="h3" color={palette.textInverse}>
                      {p.name[0]?.toUpperCase()}
                    </Txt>
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={styles.nameRow}>
                      <Txt variant="title">{p.name}</Txt>
                      {p.kind === 'child' && <Chip label="Kid" color={pillarChildHue} />}
                      {p.isOwner && <Chip label="You" color={palette.brand} />}
                    </View>
                    <Txt variant="caption" faint style={{ marginTop: 2 }}>
                      {tier.name} · {iq} Swing IQ
                    </Txt>
                  </View>
                  {active ? (
                    <Ionicons name="checkmark-circle" size={22} color={palette.brand} />
                  ) : (
                    <Ionicons name="ellipse-outline" size={22} color={palette.textFaint} />
                  )}
                </Card>
              </Pressable>
            </Animated.View>
          );
        })}

        <Pressable onPress={addChild}>
          <View style={styles.addChild}>
            <Ionicons name={isPaid ? 'add-circle-outline' : 'lock-closed'} size={20} color={palette.textDim} />
            <Txt variant="bodyMed" dim style={{ marginLeft: space.sm }}>
              Add a child {isPaid ? '' : '· Pro'}
            </Txt>
          </View>
        </Pressable>
      </View>

      {/* Account */}
      <SectionHeader title="Account" style={{ marginTop: space.xl }} />
      <Card padded={false}>
        <Row icon="call-outline" label="Phone" value={prettyPhone} />
        <View style={styles.sep} />
        <Row
          icon="star-outline"
          label="Plan"
          value={isPaid ? 'Pro' : 'Free'}
          valueColor={isPaid ? palette.gold : palette.textDim}
          action={isPaid ? undefined : 'Upgrade'}
          onPress={isPaid ? undefined : () => router.push('/paywall')}
        />
      </Card>

      {/* Settings */}
      <SectionHeader title="Settings" style={{ marginTop: space.xl }} />
      <Card padded={false}>
        <Row icon="notifications-outline" label="Notifications" chevron />
        <View style={styles.sep} />
        <Row icon="shield-checkmark-outline" label="Privacy & kids (COPPA)" chevron />
        <View style={styles.sep} />
        <Row icon="help-circle-outline" label="Help & support" chevron />
      </Card>

      <Pressable onPress={signOut} style={styles.signout} hitSlop={8}>
        <Txt variant="smallMed" color={palette.weak}>
          Sign out
        </Txt>
      </Pressable>
      <Txt variant="caption" faint center style={{ marginTop: space.md }}>
        Flushed IQ v1.0 · Made for the range
      </Txt>
    </Screen>
  );
}

const pillarChildHue = '#A78BFA';

function Row({
  icon,
  label,
  value,
  valueColor,
  chevron,
  action,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  valueColor?: string;
  chevron?: boolean;
  action?: string;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} disabled={!onPress && !chevron} style={styles.row}>
      <Ionicons name={icon} size={19} color={palette.textDim} style={{ width: 26 }} />
      <Txt variant="bodyMed" style={{ flex: 1 }}>
        {label}
      </Txt>
      {value && (
        <Txt variant="smallMed" color={valueColor ?? palette.textDim}>
          {value}
        </Txt>
      )}
      {action && (
        <View style={styles.actionPill}>
          <Txt variant="caption" color={palette.textInverse}>
            {action}
          </Txt>
        </View>
      )}
      {chevron && <Ionicons name="chevron-forward" size={16} color={palette.textFaint} style={{ marginLeft: 6 }} />}
    </Pressable>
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
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: space.base },
  profileActive: { borderColor: palette.brand },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: palette.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarChild: { backgroundColor: pillarChildHue },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  addChild: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: space.base,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: palette.border,
    borderStyle: 'dashed',
  },
  sep: { height: 1, backgroundColor: palette.border, marginLeft: space.base + 26 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: space.base, paddingHorizontal: space.base },
  actionPill: { backgroundColor: palette.brand, paddingHorizontal: 10, paddingVertical: 3, borderRadius: radius.pill },
  signout: { alignItems: 'center', paddingVertical: space.lg, marginTop: space.base },
});
