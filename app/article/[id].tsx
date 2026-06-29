import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useBookmarks } from '@/context/BookmarksContext';
import { getArticleById } from '@/data/mockNews';
import { timeAgo } from '@/utils/time';

export default function ArticleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const article = getArticleById(id ?? '');

  if (!article) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFoundText, { color: colors.text }]}>Article not found</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: colors.tint, fontSize: 16 }}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const saved = isBookmarked(article.id);

  const handleShare = async () => {
    await Share.share({
      message: `${article.title}\n\nRead on Ebony News Today`,
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.topBar, { paddingTop: insets.top + 4, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backBtn}>
          <SymbolView name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }} tintColor={colors.text} size={22} />
        </Pressable>
        <View style={styles.topActions}>
          <Pressable onPress={() => toggleBookmark(article.id)} hitSlop={12}>
            <SymbolView
              name={{ ios: saved ? 'bookmark.fill' : 'bookmark', android: 'bookmark', web: 'bookmark' }}
              tintColor={saved ? colors.tint : colors.text}
              size={22}
            />
          </Pressable>
          <Pressable onPress={handleShare} hitSlop={12}>
            <SymbolView name={{ ios: 'square.and.arrow.up', android: 'share', web: 'share' }} tintColor={colors.text} size={22} />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {article.isBreaking && (
          <View style={[styles.breakingBadge, { backgroundColor: colors.breaking }]}>
            <Text style={styles.breakingText}>BREAKING</Text>
          </View>
        )}

        <Text style={[styles.title, { color: colors.text }]}>{article.title}</Text>

        <View style={styles.meta}>
          <Text style={[styles.source, { color: colors.tint }]}>{article.source}</Text>
          <Text style={[styles.metaText, { color: colors.textMuted }]}>{timeAgo(article.publishedAt)}</Text>
          <Text style={[styles.metaText, { color: colors.textMuted }]}>{article.readTime} read</Text>
        </View>

        <Image source={{ uri: article.imageUrl }} style={styles.heroImage} resizeMode="cover" />

        <Text style={[styles.body, { color: colors.text }]}>{article.body}</Text>

        <View style={[styles.commentBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <SymbolView name={{ ios: 'bubble.left', android: 'chat_bubble_outline', web: 'chat_bubble_outline' }} tintColor={colors.textMuted} size={18} />
          <Text style={[styles.commentText, { color: colors.textSecondary }]}>
            {article.commentCount} comments — Join the conversation (coming soon)
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  backBtn: {
    padding: 4,
  },
  topActions: {
    flexDirection: 'row',
    gap: 20,
  },
  scroll: {
    padding: 16,
    paddingBottom: 40,
  },
  breakingBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 3,
    marginBottom: 10,
  },
  breakingText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 34,
    marginBottom: 12,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  source: {
    fontSize: 14,
    fontWeight: '700',
  },
  metaText: {
    fontSize: 13,
  },
  heroImage: {
    width: '100%',
    height: 220,
    borderRadius: 8,
    backgroundColor: '#E0E0E0',
    marginBottom: 20,
  },
  body: {
    fontSize: 17,
    lineHeight: 28,
    marginBottom: 24,
  },
  commentBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
  },
  commentText: {
    fontSize: 14,
    flex: 1,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  notFoundText: {
    fontSize: 18,
    fontWeight: '600',
  },
});
