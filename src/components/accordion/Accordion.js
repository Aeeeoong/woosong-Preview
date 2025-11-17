import React, { useCallback, useMemo, useState } from 'react';
import Animated, { LinearTransition } from 'react-native-reanimated';

import AccordionSection, {
  DEFAULT_ENTERING,
  DEFAULT_EXITING,
} from './AccordionSection';

// 아코디언 전체에 적용할 기본 레이아웃 애니메이션.
// springify()를 사용해 자연스러운 스프링 모션을 만들고, damping/stiffness를 조정했다.
const DEFAULT_LAYOUT = LinearTransition.springify()
  .damping(22)
  .stiffness(160)
  .mass(0.6);

function ensureSet(value = []) {
  return value instanceof Set ? value : new Set(value);
}

/**
 * Reanimated 기반 범용 아코디언 컴포넌트.
 * - 제어/비제어 모드를 모두 지원한다.
 * - 단일 또는 다중 확장(allowMultiple) 모드를 선택할 수 있다.
 * - Header/Content 렌더링을 render prop으로 받아 재사용성을 높인다.
 */
export default function Accordion({
  /**
   * sections: { key, ... } 형태의 데이터 배열.
   *   - key는 고유 식별자이며, renderHeader/renderContent에서 item으로 접근한다.
   */
  sections,
  /**
   * allowMultiple: true면 여러 섹션을 동시에 펼칠 수 있다.
   * false면 하나만 펼쳐지고 다른 섹션을 누르면 기존 섹션은 닫힌다.
   */
  allowMultiple = false,
  /**
   * expandedKeys: 제어 모드에서 외부에서 내려주는 확장 키 배열.
   * 이 값이 존재하면 내부 상태를 사용하지 않는다.
   */
  expandedKeys,
  /**
   * defaultExpandedKeys: 비제어 모드에서의 초기 확장 키 배열.
   * allowMultiple이 false라면 한 개만 사용하는 것을 권장한다.
   */
  defaultExpandedKeys,
  /**
   * onChange: 확장된 키 목록이 바뀔 때 호출되는 콜백.
   * 제어/비제어 모드 모두에서 동작한다.
   */
  onChange,
  layoutAnimation = DEFAULT_LAYOUT,
  entering = DEFAULT_ENTERING,
  exiting = DEFAULT_EXITING,
  /**
   * renderHeader: ({ item, isExpanded, onToggle, progress, animatedRef }) => ReactNode
   *   - progress는 0~1 사이 값을 가지는 Reanimated shared value.
   */
  renderHeader,
  /**
   * renderContent: ({ item, isExpanded, onToggle, progress, animatedRef }) => ReactNode
   */
  renderContent,
  /**
   * progressAnimationConfig: progress shared value에 적용할 withTiming 설정.
   */
  progressAnimationConfig,
  /**
   * containerStyle: 아코디언 전체 컨테이너 스타일.
   * sectionContainerStyle: 각 섹션(헤더+컨텐츠)을 감싸는 스타일.
   * sectionContentStyle: 컨텐츠 영역 스타일.
   */
  containerStyle,
  sectionContainerStyle,
  sectionContentStyle,
}) {
  /**
   * 선택적 컨트롤 모드를 고려해 최초 확장된 키 목록을 결정한다.
   * - expandedKeys가 있으면 완전 제어 모드이므로 해당 값으로 초기화
   * - defaultExpandedKeys가 있으면 비제어 모드의 초기값으로 사용
   * - 둘 다 없고 allowMultiple=false이면 첫 번째 항목을 자동으로 열어준다.
   */
  const deriveInitialKeys = useCallback(() => {
    if (expandedKeys) {
      return ensureSet(expandedKeys);
    }

    if (defaultExpandedKeys) {
      return ensureSet(defaultExpandedKeys);
    }

    if (!allowMultiple && sections?.[0]) {
      return new Set([sections[0].key]);
    }

    return new Set();
  }, [allowMultiple, defaultExpandedKeys, expandedKeys, sections]);

  // 내부 상태: 제어 모드가 아닐 때 확장된 키를 관리한다.
  const [internalExpandedKeys, setInternalExpandedKeys] =
    useState(deriveInitialKeys);

  // 현재 활성 키는 제어 모드/비제어 모드를 구분해 결정한다.
  const activeKeys = useMemo(
    () => ensureSet(expandedKeys ?? internalExpandedKeys),
    [expandedKeys, internalExpandedKeys]
  );

  /**
   * 내부 상태를 최신으로 갱신하고 onChange 콜백을 호출한다.
   * 제어 모드인 경우 state를 직접 변경하지 않고 콜백만 호출한다.
   */
  const updateKeys = useCallback(
    (nextSet) => {
      if (!expandedKeys) {
        setInternalExpandedKeys(new Set(nextSet));
      }
      onChange?.(Array.from(nextSet));
    },
    [expandedKeys, onChange]
  );

  /**
   * 헤더를 눌렀을 때 실제로 확장/접힘 상태를 바꾸는 로직.
   * - allowMultiple 여부에 따라 Set 조작 방식이 달라진다.
   */
  const handleToggle = useCallback(
    (key) => {
      const nextKeys = new Set(activeKeys);
      const isCurrentlyExpanded = nextKeys.has(key);

      if (allowMultiple) {
        if (isCurrentlyExpanded) {
          nextKeys.delete(key);
        } else {
          nextKeys.add(key);
        }
      } else {
        nextKeys.clear();
        if (!isCurrentlyExpanded) {
          nextKeys.add(key);
        }
      }

      updateKeys(nextKeys);
    },
    [activeKeys, allowMultiple, updateKeys]
  );

  if (!sections?.length) {
    return null;
  }

  return (
    // Animated.View에 layout 트랜지션을 적용하면 자식 섹션들의 높이 변화가 자연스럽다.
    <Animated.View layout={layoutAnimation} style={containerStyle}>
      {sections.map((item) => (
        <AccordionSection
          key={item.key}
          item={item}
          isExpanded={activeKeys.has(item.key)}
          onToggle={() => handleToggle(item.key)}
          renderHeader={renderHeader}
          renderContent={renderContent}
          layoutAnimation={layoutAnimation}
          entering={entering}
          exiting={exiting}
          containerStyle={sectionContainerStyle}
          contentContainerStyle={sectionContentStyle}
          progressAnimationConfig={progressAnimationConfig}
        />
      ))}
    </Animated.View>
  );
}
