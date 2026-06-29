import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const [breakingAlerts, setBreakingAlerts] = useState(true);
  const [localNews, setLocalNews] = useState(true);

  const menuItems: { icon: string; android: string; label: string; action: () => void }[] = [
    { icon: 'bell.fill', android: 'notifications', label: 'Notifications', action: () => Alert.alert('Notifications', 'Notification settings coming soon.') },
    { icon: 'location.fill', android: 'location_on', label: 'Manage Locations', action: () => Alert.alert('Locations', 'Currently set to Brevard County, FL') },
    { icon: 'textformat.size', android: 'format_size', label: 'Text Size', action: () => Alert.alert('Text Size', 'Text size settings coming soon.') },
    { icon: 'questionmark.circle', android: 'help', label: 'Help & Support', action: () => Alert.alert('Help', 'Contact support@ebonynewstoday.com') },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: insets.top, paddingBottom: 32 }}>
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: colors.tint }]}>
          <Text style={styles.avatarText}>EN</Text>
        </View>
        <Text style={[styles.name, { color: colors.text }]}>Guest Reader</Text>
        <Text style={[styles.email, { color: colors.textSecondary }]}>Sign in to personalize your feed</Text>
        <Pressable
          style={[styles.signInBtn, { backgroundColor: colors.tint }]}
          onPress={() => Alert.alert('Sign In', 'Account sign-in coming in a future update.')}>
          <Text style={styles.signInText}>Sign In</Text>
        </Pressable>
      </View>

      <View style={[styles.section, { borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>PREFERENCES</Text>

        <View style={[styles.row, { borderBottomColor: colors.border }]}>
          <View style={styles.rowLeft}>
            <SymbolView name={{ ios: 'bolt.fill', android: 'flash_on', web: 'flash_on' }} tintColor={colors.tint} size={20} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>Breaking News Alerts</Text>
          </View>
          <Switch value={breakingAlerts} onValueChange={setBreakingAlerts} trackColor={{ true: colors.tint }} />
        </View>

        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <SymbolView name={{ ios: 'location.fill', android: 'location_on', web: 'location_on' }} tintColor={colors.tint} size={20} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>Local News</Text>
          </View>
          <Switch value={localNews} onValueChange={setLocalNews} trackColor={{ true: colors.tint }} />
        </View>
      </View>

      <View style={[styles.section, { borderColor: colors.border }]}>
        {menuItems.map((item, i) => (
          <Pressable
            key={item.label}
            style={[styles.menuRow, i < menuItems.length - 1 && { borderBottomColor: colors.border, borderBottomWidth: StyleSheet.hairlineWidth }]}
            onPress={item.action}>
            <View style={styles.rowLeft}>
              <SymbolView
                name={{ ios: item.icon, android: item.android, web: item.android } as any}
                tintColor={colors.textSecondary}
                size={20}
              />
              <Text style={[styles.rowLabel, { color: colors.text }]}>{item.label}</Text>
            </View>
            <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} tintColor={colors.textMuted} size={16} />
          </Pressable>
        ))}
      </View>

      <Text style={[styles.version, { color: colors.textMuted }]}>Ebony News Today v1.0.0 (Demo)</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
  },
  email: {
    fontSize: 14,
    marginTop: 4,
    marginBottom: 16,
  },
  signInBtn: {
    paddingHorizontal: 32,
    paddingVertical: 10,
    borderRadius: 20,
  },
  signInText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowLabel: {
    fontSize: 16,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 8,
  },
});
