import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { useRouter } from 'expo-router';

import { DUMMY_INFORMATION_POSTS } from '../../data/informationBoard';
import { palette } from '../../styles/globalStyles';

/**
 * 정보광장 게시판 목록 화면
 * - 게시글 목록을 표시하고, 각 항목 클릭 시 상세 화면으로 이동한다.
 * - 최대 5개만 표시하고 나머지는 스크롤로 확인할 수 있다.
 * - 게시물이 없을 때 빈 상태 메시지를 표시한다.
 */
export default function InformationBoard() {
  const router = useRouter();

  // 게시물 목록
  const displayedPosts = DUMMY_INFORMATION_POSTS;

  /**
   * 게시글 항목을 렌더링하는 함수
   * - 타이틀과 작성일을 한 줄에 표시한다.
   */
  const renderItem = ({ item }) => {
    return (
      <Pressable
        style={styles.postItem}
        onPress={() => {
          router.push({
            pathname: '/board/information/[id]',
            params: { id: item.id },
          });
        }}
        android_ripple={{ color: '#f0f0f0' }}
      >
        <View style={styles.postContent}>
          <Text style={styles.postTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.postDate}>{item.date}</Text>
        </View>
      </Pressable>
    );
  };

  /**
   * 항목 사이 구분선을 렌더링하는 함수
   */
  const renderSeparator = () => <View style={styles.separator} />;

  /**
   * 빈 상태 렌더링 함수
   * - 게시물이 없을 때 표시된다.
   */
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>게시물이 없습니다.</Text>
    </View>
  );

  return (
    <FlatList
      data={displayedPosts}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ItemSeparatorComponent={renderSeparator}
      ListEmptyComponent={renderEmpty}
      contentContainerStyle={[
        styles.listContent,
        displayedPosts.length === 0 && styles.listContentEmpty,
      ]}
      style={styles.flatList}
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled
    />
  );
}

const styles = StyleSheet.create({
  flatList: {
    height: 290,
    backgroundColor: palette.background,
    marginTop: 4,
  },
  listContent: {
    paddingVertical: 8,
    flexGrow: 0, // 스크롤 작동을 위해 필수
  },
  listContentEmpty: {
    minHeight: 290,
    justifyContent: 'center',
  },
  postItem: {
    backgroundColor: palette.surface,
    paddingHorizontal: 8,
    paddingVertical: 16,
  },
  postContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: palette.textPrimary,
    marginRight: 12,
  },
  postDate: {
    fontSize: 14,
    color: palette.textSecondary,
    flexShrink: 0,
  },
  separator: {
    height: 1,
    backgroundColor: palette.border,
  },
  emptyContainer: {
    minHeight: 290,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: palette.textSecondary,
  },
});
