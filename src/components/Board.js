import React from 'react';
import { StyleSheet, View } from 'react-native';
import RemixIcon from 'react-native-remix-icon';

import LazyTabs from './tabs/LazyTabs';
import NoticeBoard from '../screens/board/NoticeBoard';
import InformationBoard from '../screens/board/InformationBoard';

/**
 * 홈 화면에서 사용하는 게시판 섹션 컴포넌트.
 * - 공지사항과 정보광장 탭을 제공한다.
 * - LazyTabs를 사용하여 탭 전환과 지연 로딩을 처리한다.
 *
 * @param {Function} onPressMore - 더보기 버튼 클릭 시 호출될 함수 (선택)
 */
export default function Board({ onPressMore }) {
  // 게시판 탭 목록 정의
  const tabs = [
    {
      key: 'noticeBoard',
      label: '공지사항',
      component: NoticeBoard,
    },
    {
      key: 'informationBoard',
      label: '정보광장',
      component: InformationBoard,
    },
  ];

  return (
    <View style={styles.boardContainer}>
      <LazyTabs
        tabs={tabs}
        initialActiveKey={tabs[0]?.key}
        containerStyle={styles.tabsWrapper}
        contentContainerStyle={styles.contentContainer}
        tabsProps={{
          title: '게시판',
          onPressMore: onPressMore, // undefined여도 Tabs 컴포넌트에서 처리됨
          moreLabel: <RemixIcon name="arrow-up-s-line" size={24} />,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  boardContainer: {
    flex: 1,
  },
  tabsWrapper: {
    flex: 1, // LazyTabs가 남은 공간을 모두 차지하도록 설정
  },
  contentContainer: {
    flex: 1,
    width: '100%',
  },
});
