import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import RemixIcon from 'react-native-remix-icon';

import { getInformationPostById } from '../../data/informationBoard';
import { palette } from '../../styles/globalStyles';

/**
 * 정보광장 게시글 상세 화면
 * - 게시글의 상세 정보(타이틀, 작성자, 작성일, 조회수, 내용)를 표시한다.
 * - 상단에 뒤로가기 버튼을 제공한다.
 */
export default function InformationBoardDetail() {
  const navigation = useNavigation();
  const route = useRoute();
  const { postId } = route.params || {};

  // 게시글 데이터 조회
  const post = getInformationPostById(postId);

  // 게시글이 없으면 에러 메시지 표시
  if (!post) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <RemixIcon name="arrow-left-line" size={24} color={palette.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>정보광장</Text>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>게시글을 찾을 수 없습니다.</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* 헤더: 뒤로가기 버튼 + 제목 */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          android_ripple={{ color: '#f0f0f0' }}
        >
          <RemixIcon name="arrow-left-line" size={24} color={palette.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>정보광장</Text>
      </View>

      {/* 게시글 내용 */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 게시글 제목 */}
        <Text style={styles.title}>{post.title}</Text>

        {/* 게시글 메타 정보 (작성자, 작성일, 조회수) */}
        <View style={styles.metaContainer}>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>작성자</Text>
            <Text style={styles.metaValue}>{post.author}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>작성일</Text>
            <Text style={styles.metaValue}>{post.date}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>조회수</Text>
            <Text style={styles.metaValue}>{post.views.toLocaleString()}</Text>
          </View>
        </View>

        {/* 구분선 */}
        <View style={styles.divider} />

        {/* 게시글 내용 */}
        <Text style={styles.content}>{post.content}</Text>
      </ScrollView>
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
    fontSize: 18,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: palette.textPrimary,
    marginBottom: 20,
    lineHeight: 32,
  },
  metaContainer: {
    marginBottom: 20,
  },
  metaRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  metaLabel: {
    fontSize: 14,
    color: palette.textSecondary,
    width: 60,
    fontWeight: '500',
  },
  metaValue: {
    fontSize: 14,
    color: palette.textPrimary,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: palette.border,
    marginVertical: 20,
  },
  content: {
    fontSize: 16,
    color: palette.textPrimary,
    lineHeight: 24,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 16,
    color: palette.textSecondary,
  },
});

