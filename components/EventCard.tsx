import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { Event } from '@/types/event';

interface EventCardProps {
  event: Event;
}

function formatEventDate(dateStr: string): string {
  const date = new Date(dateStr + 'T12:00:00');
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export default function EventCard({ event }: EventCardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.cardBackground, borderBottomColor: colors.border, opacity: pressed ? 0.95 : 1 },
      ]}>
      <Image source={{ uri: event.imageUrl }} style={styles.image} resizeMode="cover" />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {event.title}
        </Text>
        <Text style={[styles.description, { color: colors.textSecondary }]} numberOfLines={2}>
          {event.description}
        </Text>
        <View style={styles.meta}>
          <SymbolView
            name={{ ios: 'calendar', android: 'event', web: 'event' }}
            tintColor={colors.tint}
            size={14}
          />
          <Text style={[styles.metaText, { color: colors.textSecondary }]}>
            {formatEventDate(event.date)} · {event.time}
          </Text>
        </View>
        <View style={styles.meta}>
          <SymbolView
            name={{ ios: 'location.fill', android: 'location_on', web: 'location_on' }}
            tintColor={colors.textMuted}
            size={14}
          />
          <Text style={[styles.metaText, { color: colors.textMuted }]} numberOfLines={1}>
            {event.location}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 10,
    overflow: 'hidden',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: '#E0E0E0',
  },
  content: {
    padding: 14,
    gap: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  metaText: {
    fontSize: 13,
    flex: 1,
  },
});
