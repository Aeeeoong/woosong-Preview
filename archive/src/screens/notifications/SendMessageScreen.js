import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import Search, { DEFAULT_SEARCH_CATEGORIES } from '../../components/Search';
import { globalStyles, palette } from '../../styles/globalStyles';
import { DUMMY_SEND_MESSAGES } from '../../data/notification';

export default function SendMessageScreen() {
  const categories = useMemo(() => DEFAULT_SEARCH_CATEGORIES, []);
  const [results, setResults] = useState(DUMMY_SEND_MESSAGES);
  const [isSearching, setIsSearching] = useState(false);

  const filterMessages = useCallback((categoryValue, keyword) => {
    return DUMMY_SEND_MESSAGES.filter((item) => {
      const matchCategory =
        categoryValue === 'all' || item.category === categoryValue;
      const normalizedKeyword = keyword.trim().toLowerCase();
      const matchKeyword =
        normalizedKeyword.length === 0 ||
        item.title.toLowerCase().includes(normalizedKeyword) ||
        item.author.toLowerCase().includes(normalizedKeyword);
      return matchCategory && matchKeyword;
    });
  }, []);

  const handleSearch = useCallback(
    ({ category, keyword }) => {
      setIsSearching(true);

      // 실제 서비스에서는 API 요청을 호출하고 응답을 받아서 결과를 갱신한다.
      setTimeout(() => {
        const nextResults = filterMessages(category.value, keyword);
        setResults(nextResults);
        setIsSearching(false);
      }, 450);
    },
    [filterMessages]
  );

  const renderResultItem = ({ item }) => (
    <View style={styles.resultCard}>
      <Text style={styles.resultTitle}>{item.title}</Text>
      <View style={styles.resultMetaRow}>
        <Text style={styles.resultMeta}>작성자: {item.author}</Text>
        <Text style={styles.resultMeta}>작성일: {item.date}</Text>
        <Text style={styles.resultMeta}>조회수: {item.views}</Text>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={globalStyles.screenContainer}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <View style={globalStyles.screenContainer}>
        <Search
          categories={categories}
          defaultCategoryValue="all"
          loading={isSearching}
          onSubmit={handleSearch}
        />

        <View style={styles.searchResultsSection}>
          {isSearching ? (
            <View style={styles.searchLoadingContainer}>
              <ActivityIndicator size="small" color={palette.primary} />
              <Text style={styles.searchLoadingText}>조회중입니다...</Text>
            </View>
          ) : results.length === 0 ? (
            <Text style={styles.searchEmptyText}>
              검색 결과가 없습니다. 조건을 바꿔 다시 시도하세요.
            </Text>
          ) : (
            <FlatList
              data={results}
              keyExtractor={(item) => item.id}
              renderItem={renderResultItem}
              style={styles.searchResultsList}
              keyboardShouldPersistTaps="handled"
              // ItemSeparatorComponent={() => (
              //   <View style={styles.searchSeparator} />
              // )}
              contentContainerStyle={styles.searchListContent}
              initialNumToRender={5}
              windowSize={7}
              removeClippedSubviews
            />
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  searchResultsSection: {
    flex: 1,
    width: '100%',
  },
  searchLoadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchLoadingText: {
    fontSize: 14,
    color: '#4B5563',
  },
  searchEmptyText: {
    fontSize: 14,
    color: '#6B7280',
  },
  searchResultsList: {
    flex: 1,
  },
  searchListContent: {
    gap: 12,
  },
  searchSeparator: {
    height: 4,
  },
  resultCard: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  resultMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  resultMeta: {
    fontSize: 13,
    color: '#4B5563',
  },
});
