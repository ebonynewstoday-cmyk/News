import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

interface HomeHeaderProps {
  location: string;
  onSearchPress?: () => void;
}

export default function HomeHeader({ location, onSearchPress }: HomeHeaderProps) {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + 4,
          backgroundColor: colors.background,
          borderBottomColor: colors.border,
        },
      ]}>
      <View style={styles.row}>
        <Pressable style={styles.locationGroup}>
          <SymbolView
            name={{ ios: 'location.fill', android: 'location_on', web: 'location_on' }}
            tintColor={colors.tint}
            size={18}
          />
          <Text style={[styles.locationName, { color: colors.text }]} numberOfLines={1}>
            {location}
          </Text>
          <SymbolView
            name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }}
            tintColor={colors.textSecondary}
            size={16}
          />
        </Pressable>

        <View style={[styles.logoBadge, { backgroundColor: colors.tint }]}>
          <Text style={styles.logoText}>ENT</Text>
        </View>

        <Pressable onPress={onSearchPress} hitSlop={12} style={styles.searchButton}>
          <SymbolView
            name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
            tintColor={colors.text}
            size={22}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingBottom: 10,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  locationName: {
    fontSize: 15,
    fontWeight: '600',
    maxWidth: 140,
  },
  logoBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  searchButton: {
    flex: 1,
    alignItems: 'flex-end',
    padding: 4,
  },
});
