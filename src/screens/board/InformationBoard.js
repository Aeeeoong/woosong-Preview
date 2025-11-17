import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { DUMMY_INFORMATION_POSTS } from '../../data/informationBoard';
import { palette } from '../../styles/globalStyles';

/**
 * 정보광장 게시판 목록 화면
 * - 게시글 목록을 표시하고, 각 항목 클릭 시 상세 화면으로 이동한다.
 */
export default function InformationBoard() {
  const navigation = useNavigation();

  /**
   * 게시글 항목을 렌더링하는 함수
   * - 타이틀과 작성일을 한 줄에 표시한다.
   */
  const renderItem = ({ item }) => {
    return (
      <Pressable
        style={styles.postItem}
        onPress={() => {
          navigation.navigate('InformationBoardDetail', { postId: item.id });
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

  return (
    <View style={styles.container}>
      <FlatList
        data={DUMMY_INFORMATION_POSTS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={renderSeparator}
        contentContainerStyle={styles.listContent}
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
  listContent: {
    paddingVertical: 8,
  },
  postItem: {
    backgroundColor: palette.surface,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  postContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    marginLeft: 24,
  },
});
