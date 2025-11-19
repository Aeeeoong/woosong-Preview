import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette } from '../../styles/globalStyles';

/**
 * 공통 Tab 컴포넌트
 *
 * 지원 기능 요약
 * - items: [{ key, label }] 형태의 탭 버튼 목록 (최대 4개 권장)
 * - title: 탭 영역 왼쪽에 표시될 제목. title이 없으면 해당 영역은 비워 둔다.
 * - onPressMore / moreLabel: 오른쪽 더보기 영역 (전역). moreLabel은 문자열 또는 ReactNode 모두 허용한다.
 * - containerStyle: 탭 바 전체 스타일
 * - renderLabel: 탭 라벨 커스터마이징 함수
 *
 * 구조
 * [제목] [탭 바........] [더보기]
 *  └ 세 영역을 한 줄(flex-row)로 배치해 탭, 타이틀, 더보기 버튼을 동시에 노출한다.
 */
export default function Tabs({
  items,
  activeKey,
  onChange,
  containerStyle,
  renderLabel,
  title,
  titleStyle,
  onPressMore,
  moreLabel = '더보기',
  moreLabelStyle,
  headerStyle,
  // 커스텀 스타일 Props 추가
  tabItemStyle,
  tabActiveItemStyle,
  tabLabelStyle,
  tabActiveLabelStyle,
}) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <View style={[styles.inlineContainer, headerStyle]}>
      {/* 제목 영역: title이 있을 때만 렌더링 */}
      {title ? (
        <Text style={[styles.headerTitle, titleStyle]} numberOfLines={1}>
          {title}
        </Text>
      ) : null}
      <View
        style={[
          styles.tabBarBase,
          styles.inlineTabBar,
          title ? styles.tabBarWithTitle : null,
          onPressMore ? styles.tabBarWithMore : null,
          containerStyle,
        ]}
      >
        {/* 탭 버튼: 최대 4개만 표시 (디자인 가이드) */}
        {items.slice(0, 4).map((item) => {
          const isActive = item.key === activeKey;
          const handlePress = () => {
            if (!isActive) {
              onChange?.(item.key);
            }
          };

          return (
            <Pressable
              key={item.key}
              style={[
                styles.tabItem,
                isActive && styles.tabItemActive,
                tabItemStyle, // 기본 스타일 뒤에 적용하여 오버라이딩 가능하게 함
                isActive && tabActiveItemStyle,
              ]}
              onPress={handlePress}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
            >
              <Text
                style={[
                  styles.tabLabel,
                  isActive && styles.tabLabelActive,
                  tabLabelStyle,
                  isActive && tabActiveLabelStyle,
                ]}
                numberOfLines={1}
              >
                {renderLabel ? renderLabel(item, isActive) : item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {/* 전역 더보기 버튼: onPressMore가 있을 때만 렌더링 */}
      {onPressMore ? (
        <Pressable
          onPress={onPressMore}
          style={styles.moreButton}
          accessibilityRole="button"
          accessibilityLabel={
            typeof moreLabel === 'string' ? moreLabel : '더보기'
          }
        >
          {typeof moreLabel === 'string' ? (
            <Text style={[styles.moreLabel, moreLabelStyle]} numberOfLines={1}>
              {moreLabel}
            </Text>
          ) : (
            moreLabel
          )}
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  inlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    flexShrink: 0, // 탭 바 공간이 부족해도 제목은 줄어들지 않음
    fontSize: 18,
    fontWeight: '700',
    color: palette.textPrimary,
    marginRight: 8,
  },
  moreButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  moreLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: palette.primary,
  },
  inlineTabBar: {
    flex: 1,
    marginBottom: 0,
  },
  tabBarWithTitle: {
    flexShrink: 1,
  },
  tabBarWithMore: {},
  tabBarBase: {
    flexDirection: 'row',
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
    padding: 4,
    marginBottom: 12,
  },
  tabItem: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  tabItemActive: {
    backgroundColor: palette.surface,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: palette.textSecondary,
  },
  tabLabelActive: {
    color: palette.textPrimary,
    fontWeight: '700',
  },
});
