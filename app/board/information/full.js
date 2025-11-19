import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { useRouter } from 'expo-router';
import RemixIcon from 'react-native-remix-icon';

import { DUMMY_INFORMATION_POSTS } from '../../../src/data/informationBoard';
import { palette } from '../../../src/styles/globalStyles';

/**
 * 정보광장 게시판 전체 목록 화면
 * - 게시글 전체 목록을 표시하고, 각 항목 클릭 시 상세 화면으로 이동한다.
 * - 상단에 뒤로가기 버튼과 제목을 제공한다.
 * - 게시물이 없을 때 빈 상태 메시지를 표시한다.
 */
export default function InformationBoardFull() {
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
    <View style={styles.container}>
      {/* 헤더: 뒤로가기 버튼 + 제목 */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
          android_ripple={{ color: '#f0f0f0' }}
        >
          <RemixIcon
            name="arrow-left-line"
            size={24}
            color={palette.textPrimary}
          />
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>
          정보광장
        </Text>
      </View>

      {/* 게시글 목록 */}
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
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: palette.surface,
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  flatList: {
    flex: 1,
    backgroundColor: palette.background,
  },
  listContent: {
    paddingVertical: 8,
  },
  listContentEmpty: {
    flex: 1,
    justifyContent: 'center',
  },
  postItem: {
    backgroundColor: palette.surface,
    paddingHorizontal: 16,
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
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 16,
    color: palette.textSecondary,
  },
});

