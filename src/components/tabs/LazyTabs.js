import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import Tabs from './Tabs';

/**
 * 탭 UI와 콘텐츠를 함께 관리하는 범용 컴포넌트.
 *
 * 주요 기능:
 * - 탭 전환 시 React.lazy를 사용한 지연 로딩 지원
 * - 한 번 마운트된 탭은 언마운트하지 않아 사용자 상태(스크롤, 입력 등) 보존
 * - Tabs 컴포넌트와 함께 사용하여 제목, 더보기 버튼 등 추가 UI 지원
 *
 * 사용 예시:
 * ```jsx
 * <LazyTabs
 *   tabs={[
 *     { key: 'notice', label: '공지', component: NoticeScreen },
 *     { key: 'alert', label: '알림', component: React.lazy(() => import('./AlertScreen')), fallback: <Spinner /> },
 *   ]}
 *   initialActiveKey="notice"
 *   tabsProps={{ title: '게시판', onPressMore: handleMore }}
 *   suspenseFallback={<ActivityIndicator />}
 * />
 * ```
 *
 * @param {Array} tabs - 탭 목록. 각 항목은 { key, label, component, fallback? } 형태
 * @param {string} initialActiveKey - 초기 활성 탭 키 (없으면 첫 번째 탭)
 * @param {Function} onTabChange - 탭 변경 시 호출될 콜백 함수
 * @param {Object} containerStyle - LazyTabs 컨테이너 스타일
 * @param {Object} contentContainerStyle - 탭 콘텐츠 영역 스타일
 * @param {Object} tabsProps - Tabs 컴포넌트에 전달할 추가 props (title, onPressMore 등)
 * @param {ReactNode} suspenseFallback - React.lazy 로딩 중 표시될 기본 fallback UI
 */
export default function LazyTabs({
  tabs = [],
  initialActiveKey,
  onTabChange,
  containerStyle,
  contentContainerStyle,
  tabsProps,
  suspenseFallback = null,
}) {
  const derivedInitialKey = initialActiveKey ?? tabs[0]?.key ?? null;

  // 현재 활성 탭 키
  const [activeKey, setActiveKey] = useState(derivedInitialKey);
  // 한 번이라도 마운트된 탭들의 키를 추적하는 Set
  // React.lazy로 로드된 컴포넌트가 언마운트되지 않도록 하여 사용자 상태를 보존
  const [mountedKeys, setMountedKeys] = useState(() =>
    derivedInitialKey ? new Set([derivedInitialKey]) : new Set()
  );

  // 탭 배열이 변경되어 현재 선택된 탭이 사라졌다면 첫 번째 탭으로 자동 전환
  useEffect(() => {
    if (!activeKey || tabs.length === 0) {
      return;
    }
    const exists = tabs.some((tab) => tab.key === activeKey);
    if (!exists) {
      const nextKey = tabs[0]?.key ?? null;
      setActiveKey(nextKey);
      setMountedKeys(nextKey ? new Set([nextKey]) : new Set());
    }
  }, [activeKey, tabs]);

  // 활성 탭이 변경될 때마다 mountedKeys에 추가 (한 번 로드된 탭은 유지)
  useEffect(() => {
    if (!activeKey) {
      return;
    }
    setMountedKeys((prev) => {
      if (prev.has(activeKey)) {
        return prev; // 이미 마운트된 탭이면 변경 없음
      }
      return new Set([...prev, activeKey]); // 새 탭 추가
    });
  }, [activeKey]);

  // Tabs 컴포넌트에 전달할 탭 요약 정보 (key, label만 추출)
  const tabItems = useMemo(
    () => tabs.map(({ key, label }) => ({ key, label })),
    [tabs]
  );

  // 탭 변경 핸들러
  const handleTabChange = useCallback(
    (nextKey) => {
      setActiveKey(nextKey);
      onTabChange?.(nextKey);
    },
    [onTabChange]
  );

  if (!tabs.length) {
    return null;
  }

  return (
    <View style={containerStyle}>
      <Tabs
        items={tabItems}
        activeKey={activeKey}
        onChange={handleTabChange}
        {...tabsProps}
      />
      <View style={[styles.contentContainer, contentContainerStyle]}>
        {tabs.map((tab) => {
          // 아직 마운트되지 않은 탭은 렌더링하지 않음
          if (!mountedKeys.has(tab.key)) {
            return null;
          }

          const ScreenComponent = tab.component;
          const isActive = tab.key === activeKey;
          // 개별 탭에 fallback이 지정되어 있으면 우선 사용, 없으면 공통 suspenseFallback 사용
          const fallbackNode =
            typeof tab.fallback !== 'undefined'
              ? tab.fallback
              : suspenseFallback;

          return (
            <View
              key={tab.key}
              style={[
                styles.tabPane,
                isActive ? styles.tabPaneVisible : styles.tabPaneHidden,
              ]}
            >
              {ScreenComponent ? (
                <React.Suspense fallback={fallbackNode}>
                  <ScreenComponent />
                </React.Suspense>
              ) : null}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
  },
  tabPane: {
    flex: 1,
  },
  tabPaneVisible: {
    display: 'flex',
  },
  tabPaneHidden: {
    display: 'none',
  },
});
