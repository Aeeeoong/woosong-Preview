import React, { useRef } from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';

/**
 * 홈 화면 등에서 재사용할 수 있는 퀵 링크 캐러셀 컴포넌트.
 *
 * 전달받는 props:
 * - items: { id, title, subtitle, icon } 형태의 데이터 배열
 * - onPressItem: 아이템을 눌렀을 때 실행할 콜백
 *
 * 컴포넌트 책임:
 * - UI 렌더링 및 슬라이드 애니메이션
 * - 터치 이벤트 발생 위치에서 onPressItem만 호출하고 로직은 관여하지 않는다.
 *
 * 이렇게 분리하면 View가 단일 책임만 가지므로 SOLID의 SRP(단일 책임) 원칙을 만족한다.
 */
export function QuickLinkCarousel({ items, onPressItem, renderCardContent }) {
  const scrollX = useRef(new Animated.Value(0)).current;
  const { width } = useWindowDimensions(); //전체 화면 너비 계산

  // 카드 너비와 스냅 간격 계산.
  const horizontalPadding = 24; // 부모 컨테이너(`subContainer`)에서 사용한 좌우 패딩과 동일하게 맞춘다.
  const itemSpacing = 16; // 카드 사이의 간격.
  const itemsPerScreen = 2; // 한 화면에 동시에 보여줄 카드 수 (1-up, 2-up 등으로 손쉽게 변경 가능).
  const itemWidth =
    (width - horizontalPadding * 2 - itemSpacing * (itemsPerScreen - 1)) /
    itemsPerScreen;
  // 각 카드가 차지하는 총 폭(카드 넓이 + 오른쪽 간격). 스크롤 offset 계산에 사용한다.
  const itemFullWidth = itemWidth + itemSpacing;
  const maxOffset = Math.max(
    0,
    itemFullWidth * (items.length - itemsPerScreen)
  );
  const pageCount = Math.max(1, Math.ceil(items.length / itemsPerScreen));
  /**
   * snapToOffsets에 넘길 페이지별 시작 offset 목록을 계산한다.
   * - pageIndex마다 itemsPerScreen만큼 카드가 이동한다고 보고 offset을 구한다.
   * - 마지막 페이지는 카드 수가 부족해도 maxOffset을 넘지 않도록 clamp 처리한다.
   */
  const pageOffsets = Array.from({ length: pageCount }).map((_, pageIndex) => {
    const startIndex = pageIndex * itemsPerScreen;
    const rawOffset = itemFullWidth * startIndex;
    return Math.min(rawOffset, maxOffset);
  });

  /**
   * 마지막 페이지에 카드 수가 덜 차 있어도 정확한 위치에 스냅되도록
   * snapToOffsets를 사용한다. (snapToInterval만 쓰면 마지막 페이지가 짧을 때
   * 원하는 위치에서 정지하지 않아 인디케이터가 흐릿해지는 문제가 발생)
   */
  return (
    <View style={styles.carouselContainer}>
      <Animated.FlatList
        data={items}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled
        snapToOffsets={pageOffsets}
        snapToAlignment="start"
        decelerationRate="fast"
        bounces={false}
        contentContainerStyle={[styles.carouselListContent]}
        renderItem={({ item, index }) => {
          const isLast = index === items.length - 1;
          return (
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => onPressItem?.(item)}
              style={[
                styles.carouselCard,
                {
                  width: itemWidth,
                  marginRight: isLast ? 0 : itemSpacing,
                },
              ]}
            >
              {renderCardContent ? (
                renderCardContent(item)
              ) : (
                <>
                  <Image
                    source={{ uri: item.icon }}
                    style={styles.carouselIcon}
                  />
                  <Animated.Text style={styles.carouselTitle}>
                    {item.title}
                  </Animated.Text>
                  <Animated.Text style={styles.carouselSubtitle}>
                    {item.subtitle}
                  </Animated.Text>
                </>
              )}
            </TouchableOpacity>
          );
        }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      />

      {/* 페이지 인디케이터 */}
      <View style={styles.carouselPagination}>
        {Array.from({ length: pageCount }).map((_, pageIndex) => {
          /**
           * 각 인디케이터(dot)가 활성화되는(가장 밝고 크게 보이는) 스크롤 범위를 계산한다.
           * currentOffset : 현재 페이지가 중앙에 올 때의 이론상 스크롤 위치
           * prevOffset / nextOffset : 이전/다음 페이지의 스크롤 위치 (없으면 ±itemFullWidth)
           * → 이렇게 정의해두면 마지막 페이지처럼 카드가 덜 차 있는 경우에도 자연스럽게 보간된다.
           */
          const currentOffset = pageOffsets[pageIndex];
          const prevOffset =
            pageOffsets[Math.max(pageIndex - 1, 0)] ??
            currentOffset - itemFullWidth;
          const nextOffset =
            pageOffsets[Math.min(pageIndex + 1, pageOffsets.length - 1)] ??
            currentOffset + itemFullWidth;
          const inputRange = [
            pageIndex === 0 ? currentOffset - itemFullWidth : prevOffset,
            currentOffset,
            pageIndex === pageOffsets.length - 1
              ? currentOffset + itemFullWidth
              : nextOffset,
          ];

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.85, 1.1, 0.85],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={`carousel-dot-${pageIndex}`}
              style={[
                styles.carouselPaginationDot,
                {
                  opacity,
                  transform: [{ scale }],
                },
              ]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  carouselContainer: {
    marginTop: 20,
  },
  carouselListContent: {
    paddingTop: 4,
  },
  carouselCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    paddingVertical: 24,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  carouselIcon: {
    width: 56,
    height: 56,
    marginBottom: 16,
    resizeMode: 'contain',
  },
  carouselTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 6,
  },
  carouselSubtitle: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  carouselPagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  carouselPaginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563eb',
    marginHorizontal: 4,
  },
});

export default QuickLinkCarousel;
