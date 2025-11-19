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
export function QuickLinkGrid({ items, onPressItem, columns = 3, gap = 12 }) {
  // 실제 컨테이너 너비를 측정하여 정확한 계산을 위해 사용
  const [containerWidth, setContainerWidth] = useState(0);

  // 그리드 레이아웃 설정 (Props로 전달받음, 기본값 사용)
  // - columns: 한 줄에 보여줄 아이템 개수 (기본값: 3)
  // - gap: 아이템 사이의 간격 (기본값: 12)

  // --------------------------------------------------------------------------
  // [신입 개발자를 위한 반응형 그리드 계산 설명]
  //
  // React Native에는 CSS의 calc() 함수가 없기 때문에 자바스크립트로 직접 계산해야 합니다.
  //
  // 공식:
  // 전체 너비 = (아이템 너비 * 컬럼 수) + (간격 * (컬럼 수 - 1))
  //
  // 우리가 구하고 싶은 건 '아이템 너비'이므로 식을 변형하면:
  // 아이템 너비 = (전체 너비 - (간격 * (컬럼 수 - 1))) / 컬럼 수
  //
  // 예시 (너비 300px, 간격 10px, 3열):
  // (300 - (10 * 2)) / 3 = (300 - 20) / 3 = 280 / 3 = 93.33px
  // --------------------------------------------------------------------------
  const itemWidth = containerWidth > 0 ? (containerWidth - gap * (columns - 1)) / columns : 0;

  // 정사각형 비율 유지를 위해 높이도 너비와 동일하게 설정
  const itemHeight = itemWidth;

  // 아이콘 크기는 아이템 너비의 50%로 설정하여 비율 유지
  const iconSize = Math.floor(itemWidth * 0.4);
  
  // 텍스트와 아이콘 사이의 간격도 아이템 크기에 비례하여 설정 (약 0.5%)
  const textMargin = Math.floor(itemWidth * 0.05);

  const renderGridItem = (item) => {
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
            // margin은 더 이상 필요 없음 (gap이 처리함)
          },
        ]}
      >
        <View style={[styles.iconContainer, { marginBottom: textMargin }]}>
          <Image 
            source={{ uri: item.icon }} 
            style={{ width: iconSize, height: iconSize }} 
            contentFit="contain" 
            transition={200} 
          />
        </View>

        <Text style={styles.itemText} numberOfLines={2}>
          {item.title}
        </Text>
      </TouchableOpacity>
    );
  };

  const handleLayout = (event) => {
    const { width } = event.nativeEvent.layout;
    setContainerWidth(width);
  };

  return (
    <View style={styles.gridContainer} onLayout={handleLayout}>
      {/* containerWidth가 계산된 후에만 렌더링하여 깜빡임 방지 */}
      {containerWidth > 0 && <View style={[styles.grid, { gap }]}>{items.map((item) => renderGridItem(item))}</View>}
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
    // gap은 인라인 스타일로 전달하거나 여기서 설정 가능 (동적 변경을 위해 위에서 인라인으로 전달함)
    // negative margin 제거됨 (더 이상 필요 없음)
  },
  gridItem: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    // paddingVertical: 10,
    paddingHorizontal: 8,
    // 그림자 효과
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 32,
  },
  itemText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#101828',
    textAlign: 'center',
    // 가독성을 위해 줄 간격을 글자 크기의 1.2배로 설정 (약 16.8px)
    lineHeight: 14 * 1.2,
  },
});

export default QuickLinkGrid;
