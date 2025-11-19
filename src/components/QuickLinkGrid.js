import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';

/**
 * 홈 화면에서 사용하는 퀵 링크 그리드 컴포넌트
 *
 * 기능:
 * - 가로 3등분 / 세로 4등분의 그리드 레이아웃 (총 12개 아이템)
 * - 각 아이템은 정사각형 형태로 아이콘과 텍스트로 구성
 * - 아이템 간격은 12px로 일정하게 유지
 * - 터치 시 외부 링크 또는 내부 화면으로 이동
 *
 * Props:
 * @param {Array} items - { id, title, icon, url?, screen? } 형태의 데이터 배열
 * @param {Function} onPressItem - 아이템을 눌렀을 때 실행할 콜백 함수
 *
 * 설계 원칙:
 * - 단일 책임 원칙(SRP): UI 렌더링만 담당, 네비게이션 로직은 상위 컴포넌트에서 처리
 * - 재사용성: 다양한 데이터 소스와 액션 핸들러를 받아 유연하게 사용 가능
 * - 반응형 디자인: 실제 컨테이너 너비를 측정하여 정확한 3등분 계산
 */
export function QuickLinkGrid({ items, onPressItem }) {
  // 실제 컨테이너 너비를 측정하여 정확한 계산을 위해 사용
  const [containerWidth, setContainerWidth] = useState(0);

  // 그리드 레이아웃 계산
  // - 아이템 간격: 12px (요구사항에 따라)
  // - 열 수: 3개 (가로 3등분)
  const itemSpacing = 12;
  const columns = 3;

  // 각 아이템의 너비 계산
  // 컨테이너 너비에서 아이템 간격(2개)을 뺀 후 3으로 나눔
  // 부모 컨테이너의 패딩은 이미 적용된 상태이므로 여기서는 고려하지 않음
  const itemWidth = containerWidth > 0 ? (containerWidth - itemSpacing * (columns - 1)) / columns : 0;

  // 정사각형을 유지하기 위해 높이도 너비와 동일하게 설정
  const itemHeight = itemWidth;

  /**
   * 그리드 아이템 렌더링 함수
   * 각 아이템은 정사각형 형태로 아이콘과 텍스트를 포함
   * 모든 아이템에 동일한 마진을 적용하고, 그리드 컨테이너의 음수 마진으로 정렬 보정
   */
  const renderGridItem = (item, index) => {
    return (
      <TouchableOpacity
        key={item.id}
        activeOpacity={0.7}
        onPress={() => onPressItem?.(item)}
        style={[
          styles.gridItem,
          {
            width: itemWidth,
            height: itemHeight,
            marginRight: itemSpacing,
            marginBottom: itemSpacing,
          },
        ]}
      >
        {/* 아이콘 영역 */}
        <View style={styles.iconContainer}>
          <Image source={{ uri: item.icon }} style={styles.icon} contentFit="contain" transition={200} />
        </View>

        {/* 텍스트 영역 */}
        <Text style={styles.itemText} numberOfLines={2}>
          {item.title}
        </Text>
      </TouchableOpacity>
    );
  };

  // 컨테이너의 실제 너비를 측정
  const handleLayout = (event) => {
    const { width } = event.nativeEvent.layout;
    setContainerWidth(width);
  };

  return (
    <View style={styles.gridContainer} onLayout={handleLayout}>
      {containerWidth > 0 && <View style={styles.grid}>{items.map((item, index) => renderGridItem(item, index))}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  gridContainer: {
    width: '100%',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // 마지막 열과 마지막 행의 마진을 상쇄하기 위해 음수 마진 사용
    marginRight: -12, // 마지막 열의 오른쪽 마진 상쇄
    marginBottom: -12, // 마지막 행의 하단 마진 상쇄
  },
  gridItem: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    // 그림자 효과로 깊이감 추가
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3, // Android 그림자
  },
  iconContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    minHeight: 48, // 최소 아이콘 영역 높이 보장
  },
  icon: {
    width: 48,
    height: 48,
  },
  itemText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#101828',
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default QuickLinkGrid;
