import { Redirect, Tabs } from 'expo-router';

import { TabBar } from '@/components/TabBar';
import { palette } from '@/theme';
import { useApp } from '@/store/app';

export default function TabsLayout() {
  const onboarded = useApp((s) => s.onboarded);

  // Auth gate: the five-tab app is only reachable once phone onboarding is done.
  if (!onboarded) return <Redirect href="/onboarding" />;

  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: palette.bg },
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="basics" />
      <Tabs.Screen name="train" />
      <Tabs.Screen name="clubhouse" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
