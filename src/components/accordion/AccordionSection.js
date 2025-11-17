import React, { useEffect, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedRef,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

export const DEFAULT_ENTERING = FadeIn.duration(160);
export const DEFAULT_EXITING = FadeOut.duration(120);

/**
 * 단일 아코디언 섹션.
 * - Header/Content 렌더링을 render prop으로 받아 재사용성을 높인다.
 * - React Native Reanimated 기반으로 확장/축소 애니메이션을 수행한다.
 *
 * props 설명:
 * - item: 상위에서 내려준 섹션 데이터 (필수)
 * - isExpanded: 현재 섹션이 열려있는지 여부
 * - onToggle: 헤더 클릭 시 호출할 토글 함수
 * - renderHeader / renderContent: UI를 실제로 그리는 render prop
 * - layoutAnimation / entering / exiting: 레이아웃 및 출입 애니메이션 설정
 * - containerStyle / contentContainerStyle: 스타일 커스터마이징 포인트
 * - progressAnimationConfig: withTiming에 주입할 애니메이션 설정값
 */
export default function AccordionSection({
  item,
  isExpanded,
  onToggle,
  renderHeader,
  renderContent,
  layoutAnimation,
  entering = DEFAULT_ENTERING,
  exiting = DEFAULT_EXITING,
  containerStyle,
  contentContainerStyle,
  progressAnimationConfig,
}) {
  // 섹션 확장 여부에 따라 0(접힘) ~ 1(펼침)을 표현하는 공유값.
  const progress = useSharedValue(isExpanded ? 1 : 0);
  // 레이아웃 애니메이션이 올바르게 동작하도록 ref를 관리한다.
  const animatedRef = useAnimatedRef();

  useEffect(() => {
    // isExpanded 변경 시 progress 값을 타이밍 애니메이션으로 갱신한다.
    progress.value = withTiming(isExpanded ? 1 : 0, {
      duration: 220,
      ...progressAnimationConfig,
    });
  }, [isExpanded, progress, progressAnimationConfig]);

  const headerElement = useMemo(
    () =>
      renderHeader({
        item,
        isExpanded,
        onToggle,
        progress,
        animatedRef,
      }),
    [animatedRef, isExpanded, item, onToggle, progress, renderHeader]
  );

  const contentElement = useMemo(() => {
    if (!isExpanded) {
      return null;
    }

    return (
      <Animated.View
        layout={layoutAnimation}
        entering={entering}
        exiting={exiting}
        style={[styles.contentContainer, contentContainerStyle]}
      >
        {renderContent({
          item,
          isExpanded,
          onToggle,
          progress,
          animatedRef,
        })}
      </Animated.View>
    );
  }, [
    animatedRef,
    contentContainerStyle,
    entering,
    exiting,
    isExpanded,
    item,
    layoutAnimation,
    onToggle,
    progress,
    renderContent,
  ]);

  return (
    <Animated.View
      ref={animatedRef}
      layout={layoutAnimation}
      style={containerStyle}
    >
      {/* 헤더는 항상 렌더링한다. (접힌 상태에서도 보임) */}
      {headerElement}
      {/* 확장 상태일 때만 콘텐츠를 렌더링한다. */}
      {contentElement}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    overflow: 'hidden',
  },
});
