import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import RemixIcon from 'react-native-remix-icon';

import { palette } from '../styles/globalStyles';

import LazyTabs from './tabs/LazyTabs';
import NoticeBoard from '../screens/board/NoticeBoard';
import InformationBoard from '../screens/board/InformationBoard';

/**
 * 홈 화면에서 사용하는 게시판 섹션 컴포넌트.
 * - 공지사항과 정보광장 탭을 제공한다.
 * - LazyTabs를 사용하여 탭 전환과 지연 로딩을 처리한다.
 * - 탭 바 오른쪽에 더보기 버튼이 있으며, 현재 활성화된 탭에 따라 해당 탭의 전체 목록 페이지로 이동한다.
 *   - 공지사항 탭 활성 시: NoticeBoardFull 페이지로 이동
 *   - 정보광장 탭 활성 시: InformationBoardFull 페이지로 이동
 */
export default function Board({ onPressMore }) {
  const router = useRouter();

  // 게시판 탭 목록 정의
  const tabs = [
    {
      key: 'noticeBoard',
      label: '공지사항',
      component: NoticeBoard,
      onPressMore: () => {
        router.push('/board/notice/full');
      },
    },
    {
      key: 'informationBoard',
      label: '정보광장',
      component: InformationBoard,
      onPressMore: () => {
        router.push('/board/information/full');
      },
    },
  ];

  return (
    <LazyTabs
      tabs={tabs}
      initialActiveKey={tabs[0]?.key}
      suspenseFallback={
        <View style={styles.fallbackContainer}>
          <ActivityIndicator size="small" color={palette.primary} />
        </View>
      }
      tabsProps={{
        title: '게시판',
        moreLabel: <RemixIcon name="arrow-up-s-line" size={24} />,
      }}
    />
  );
}

const styles = StyleSheet.create({
  fallbackContainer: {
    minHeight: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
