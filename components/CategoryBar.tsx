import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { CATEGORIES } from '@/constants/Categories';
import { useColorScheme } from '@/components/useColorScheme';
import { NewsCategory } from '@/types/news';

interface CategoryBarProps {
  selected: NewsCategory;
  onSelect: (category: NewsCategory) => void;
}

export default function CategoryBar({ selected, onSelect }: CategoryBarProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <View style={[styles.container, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        {CATEGORIES.map((cat) => {
          const isActive = cat.id === selected;
          return (
            <Pressable
              key={cat.id}
              onPress={() => onSelect(cat.id)}
              style={[
                styles.chip,
                isActive && { borderBottomColor: colors.tint, borderBottomWidth: 2 },
              ]}>
              <Text
                style={[
                  styles.chipText,
                  { color: isActive ? colors.tint : colors.textSecondary },
                  isActive && styles.chipTextActive,
                ]}>
                {cat.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  scroll: {
    paddingHorizontal: 12,
    gap: 4,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: -StyleSheet.hairlineWidth,
  },
  chipText: {
    fontSize: 15,
    fontWeight: '500',
  },
  chipTextActive: {
    fontWeight: '700',
  },
});
