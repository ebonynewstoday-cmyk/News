import { Image } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useBookmarks } from '@/context/BookmarksContext';
import { Article } from '@/types/news';
import { timeAgo } from '@/utils/time';

interface NewsCardProps {
  article: Article;
  onPress: () => void;
  variant?: 'default' | 'featured';
}

export default function NewsCard({ article, onPress, variant = 'default' }: NewsCardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked(article.id);

  if (variant === 'featured') {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.featuredCard,
          { backgroundColor: colors.cardBackground, opacity: pressed ? 0.95 : 1 },
        ]}>
        <Image source={{ uri: article.imageUrl }} style={styles.featuredImage} resizeMode="cover" />
        <View style={styles.featuredContent}>
          {article.isBreaking && (
            <View style={[styles.breakingBadge, { backgroundColor: colors.breaking }]}>
              <Text style={styles.breakingText}>BREAKING</Text>
            </View>
          )}
          <Text style={[styles.featuredTitle, { color: colors.text }]} numberOfLines={3}>
            {article.title}
          </Text>
          <View style={styles.meta}>
            <Text style={[styles.source, { color: colors.textSecondary }]}>{article.source}</Text>
            <Text style={[styles.dot, { color: colors.textMuted }]}>·</Text>
            <Text style={[styles.time, { color: colors.textMuted }]}>{timeAgo(article.publishedAt)}</Text>
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.cardBackground, borderBottomColor: colors.border, opacity: pressed ? 0.95 : 1 },
      ]}>
      <View style={styles.cardBody}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={3}>
          {article.title}
        </Text>
        <View style={styles.meta}>
          <Text style={[styles.source, { color: colors.textSecondary }]}>{article.source}</Text>
          <Text style={[styles.dot, { color: colors.textMuted }]}>·</Text>
          <Text style={[styles.time, { color: colors.textMuted }]}>{timeAgo(article.publishedAt)}</Text>
          {article.commentCount > 0 && (
            <>
              <Text style={[styles.dot, { color: colors.textMuted }]}>·</Text>
              <Text style={[styles.time, { color: colors.textMuted }]}>{article.commentCount} comments</Text>
            </>
          )}
        </View>
      </View>
      <View style={styles.thumbnailWrap}>
        <Image source={{ uri: article.imageUrl }} style={styles.thumbnail} resizeMode="cover" />
        <Pressable
          onPress={() => toggleBookmark(article.id)}
          style={styles.bookmarkBtn}
          hitSlop={8}>
          <SymbolView
            name={{
              ios: saved ? 'bookmark.fill' : 'bookmark',
              android: saved ? 'bookmark' : 'bookmark_border',
              web: saved ? 'bookmark' : 'bookmark_border',
            }}
            tintColor={saved ? colors.tint : colors.textMuted}
            size={18}
          />
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  cardBody: {
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    marginBottom: 8,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },
  source: {
    fontSize: 12,
    fontWeight: '500',
  },
  dot: {
    fontSize: 12,
  },
  time: {
    fontSize: 12,
  },
  thumbnailWrap: {
    position: 'relative',
  },
  thumbnail: {
    width: 100,
    height: 72,
    borderRadius: 6,
    backgroundColor: '#E0E0E0',
  },
  bookmarkBtn: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    padding: 2,
  },
  featuredCard: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    borderRadius: 10,
    overflow: 'hidden',
  },
  featuredImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#E0E0E0',
  },
  featuredContent: {
    padding: 14,
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    marginTop: 6,
    marginBottom: 8,
  },
  breakingBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 3,
  },
  breakingText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
