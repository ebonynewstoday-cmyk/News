import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';

import CategoryBar from '@/components/CategoryBar';
import HomeHeader from '@/components/HomeHeader';
import NewsCard from '@/components/NewsCard';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { getArticlesByCategory } from '@/data/mockNews';
import { Article, NewsCategory } from '@/types/news';

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const [category, setCategory] = useState<NewsCategory>('for-you');
  const [refreshing, setRefreshing] = useState(false);
  const [articles, setArticles] = useState(() => getArticlesByCategory('for-you'));

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setArticles(getArticlesByCategory(category));
      setRefreshing(false);
    }, 800);
  }, [category]);

  const onCategoryChange = useCallback((cat: NewsCategory) => {
    setCategory(cat);
    setArticles(getArticlesByCategory(cat));
  }, []);

  const openArticle = useCallback(
    (id: string) => {
      router.push(`/article/${id}`);
    },
    [router]
  );

  const renderItem = useCallback(
    ({ item, index }: { item: Article; index: number }) => {
      if (index === 0 && item.isBreaking) {
        return <NewsCard article={item} onPress={() => openArticle(item.id)} variant="featured" />;
      }
      return <NewsCard article={item} onPress={() => openArticle(item.id)} />;
    },
    [openArticle]
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <HomeHeader
        location="Brevard County"
        onSearchPress={() => router.push('/(tabs)/discover')}
      />
      <CategoryBar selected={category} onSelect={onCategoryChange} />
      <FlatList
        data={articles}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.tint} />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    paddingBottom: 24,
  },
});
