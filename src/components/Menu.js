import React, { useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View, Image } from 'react-native';
import RemixIcon from 'react-native-remix-icon';
import Animated, {
  Easing,
  LinearTransition,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';

import Drawer from './Drawer';
import { Accordion } from './accordion';
import { useDrawer } from '../hooks/useDrawer';
import { palette } from '../styles/globalStyles';
import { useAuth } from '../context/AuthContext';
/**
 * Drawer 메뉴 전용 아코디언 헤더 렌더러.
 * - 공통 Accordion에서 내려주는 progress 값을 이용해 아이콘 회전을 제어한다.
 * - 적절한 Accessible Label을 유지한다.
 */
function MenuAccordionHeader({ item, onToggle, isExpanded, progress }) {
  const chevronStyle = useAnimatedStyle(
    () => ({
      transform: [{ rotate: `${progress.value * 180}deg` }],
    }),
    [progress]
  );

  return (
    <Pressable
      onPress={onToggle}
      style={({ pressed }) => [
        styles.menuItem,
        pressed && styles.menuItemPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${item.label} 메뉴 ${
        isExpanded ? '접기' : '펼치기'
      }`}
    >
      <View style={styles.menuItemHeader}>
        {item.icon ? (
          <RemixIcon name={item.icon} size={20} style={styles.menuItemIcon} />
        ) : null}
        <View style={styles.menuItemTitleWrapper}>
          <Text style={styles.menuItemLabel}>{item.label}</Text>
        </View>
        <Animated.View style={[styles.menuItemChevron, chevronStyle]}>
          <RemixIcon
            name="arrow-down-s-line"
            size={18}
            style={styles.menuItemChevronIcon}
          />
        </Animated.View>
      </View>
    </Pressable>
  );
}

/**
 * Drawer 메뉴 전용 아코디언 콘텐츠 렌더러.
 * - description과 actions가 있을 때만 해당 블록을 노출한다.
 */
function MenuAccordionContent({ item, onNavigate }) {
  const summary = typeof item.summary === 'string' ? item.summary : null;
  const linkItems = item.actions ?? [];

  if (!summary && !linkItems.length) {
    return null;
  }

  return (
    <View style={styles.menuItemBody}>
      {summary ? (
        <Text style={styles.menuItemDescription}>{summary}</Text>
      ) : null}
      {linkItems.length ? (
        <View style={styles.menuActionList}>
          {linkItems.map((entry) => (
            <Pressable
              key={entry.key}
              onPress={() => onNavigate?.(entry, item)}
              style={({ pressed }) => [
                styles.menuActionButton,
                pressed && styles.menuActionButtonPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={`${entry.label} 화면으로 이동`}
            >
              <Text style={styles.menuActionLabel}>{entry.label}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

export default function Menu() {
  const { logout } = useAuth();
  const router = useRouter();
  const {
    visible,
    openDrawer,
    closeDrawer,
    handleModalShow,
    drawerWidth,
    translateX,
    panHandlers,
  } = useDrawer({ placement: 'left' });

  const handleNavigate = useCallback(
    (entry) => {
      // Drawer는 먼저 닫아 UI 겹침을 방지한다.
      closeDrawer();

      // 1) 커스텀 onPress가 있으면 우선 실행 (외부에서 직접 제어)
      if (entry?.onPress) {
        entry.onPress();
        return;
      }

      // 2) screen 키가 있으면 Expo Router로 이동
      if (entry?.screen) {
        // 스크린 이름을 경로로 변환
        const screenToPath = {
          DashboardOverview: '/dashboard/overview',
          DashboardAlerts: '/dashboard/alerts',
          StudentRoster: '/students/roster',
          StudentSupport: '/students/support',
          ScheduleCalendar: '/schedule/calendar',
          ScheduleRooms: '/schedule/rooms',
          SettingsProfile: '/settings/profile',
          SettingsNotifications: '/settings/notifications',
        };
        const path = screenToPath[entry.screen] || `/${entry.screen.toLowerCase()}`;
        
        if (entry?.params) {
          router.push({ pathname: path, params: entry.params });
          return;
        }
        router.push(path);
      }
    },
    [closeDrawer, router]
  );

  // Drawer에 노출할 섹션 정의.
  // 실제 앱에서는 서버 응답 등을 이 구조에 맞춰 map하면 된다.
  const menuItems = useMemo(
    () => [
      {
        key: 'dashboard',
        label: '대시보드',
        summary: '주요 지표와 알림을 확인합니다.',
        icon: 'dashboard-2-line',
        actions: [
          {
            key: 'dashboard-overview',
            label: '학사 지표 요약',
            screen: 'DashboardOverview',
          },
          {
            key: 'dashboard-alerts',
            label: '알림 센터',
            screen: 'DashboardAlerts',
          },
        ],
      },
      {
        key: 'students',
        label: '학생 관리',
        summary: '학생 정보를 조회하고 지원 요청을 관리합니다.',
        icon: 'team-line',
        actions: [
          {
            key: 'students-roster',
            label: '학생 목록',
            screen: 'StudentRoster',
          },
          {
            key: 'students-support',
            label: '학생 지원 요청',
            screen: 'StudentSupport',
          },
        ],
      },
      {
        key: 'schedule',
        label: '수업 일정',
        summary: '주간 강의 및 주요 일정을 관리합니다.',
        icon: 'calendar-event-line',
        actions: [
          {
            key: 'schedule-calendar',
            label: '학사 일정 표',
            screen: 'ScheduleCalendar',
          },
          {
            key: 'schedule-rooms',
            label: '강의실 배정',
            screen: 'ScheduleRooms',
          },
        ],
      },
      {
        key: 'settings',
        label: '설정',
        summary: '개인 설정 및 환경을 변경합니다.',
        icon: 'settings-3-line',
        actions: [
          {
            key: 'settings-profile',
            label: '계정 설정',
            screen: 'SettingsProfile',
          },
          {
            key: 'settings-notifications',
            label: '알림 설정',
            screen: 'SettingsNotifications',
          },
        ],
      },
    ],
    []
  );

  return (
    <>
      <Pressable
        style={styles.drawerTrigger}
        onPress={openDrawer}
        accessibilityRole="button"
        accessibilityLabel="메뉴 열기"
      >
        <Text style={styles.drawerTriggerLabel}>
          <RemixIcon name="menu-line" size={24} />
        </Text>
      </Pressable>

      <Drawer
        visible={visible}
        onRequestClose={closeDrawer}
        onShow={handleModalShow}
        drawerWidth={drawerWidth}
        translateX={translateX}
        panHandlers={panHandlers}
        placement="left"
      >
        <View style={styles.drawerHeader}>
          <Pressable
            onPress={closeDrawer}
            style={styles.closeButtonLeft}
            accessibilityRole="button"
            accessibilityLabel="메뉴 닫기"
          >
            <Text style={styles.drawerCloseLabel}>
              <RemixIcon name="close-line" size={30} />
            </Text>
          </Pressable>
          <Image
            source={{ uri: 'https://reactjs.org/logo-og.png' }}
            width={30}
            height={30}
          />
          <Text
            style={[styles.drawerTitle, { paddingRight: 20 }]}
            numberOfLines={1}
          >
            컴퓨터공학과
          </Text>
        </View>

        {/* 범용 Accordion 컴포넌트에 메뉴 데이터를 주입한다.
            renderHeader/renderContent로 메뉴 전용 UI를 전달해 재사용성을 확보한다. */}
        <Accordion
          sections={menuItems}
          allowMultiple={false}
          defaultExpandedKeys={menuItems[0] ? [menuItems[0].key] : undefined}
          renderHeader={(props) => <MenuAccordionHeader {...props} />}
          renderContent={(props) => (
            <MenuAccordionContent {...props} onNavigate={handleNavigate} />
          )}
          // progressAnimationConfig: 헤더에서 사용하는 progress shared value 속도/곡선 정의.
          progressAnimationConfig={{
            duration: 220,
            easing: Easing.out(Easing.cubic),
          }}
          containerStyle={styles.menuList}
          sectionContainerStyle={styles.accordionItem}
        />
        <Animated.View layout={LinearTransition.springify()}>
          <Pressable
            style={[styles.logoutButton, { marginTop: 10 }]}
            onPress={() => {
              logout();
            }}
          >
            <Text style={styles.logoutButtonLabel}>로그아웃</Text>
          </Pressable>
        </Animated.View>
      </Drawer>
    </>
  );
}

const styles = StyleSheet.create({
  accordionItem: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.surface,
    overflow: 'hidden',
  },
  closeButtonLeft: {
    position: 'absolute',
    right: 0,
    top: '50%',
    transform: [{ translateY: '-50%' }],
    zIndex: 1,
  },
  drawerTrigger: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  drawerTriggerLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  drawerHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    height: 40,
  },
  drawerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  drawerCloseLabel: {},
  logoutButton: {
    backgroundColor: palette.primary,
    padding: 10,
    borderRadius: 5,
  },
  logoutButtonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.onPrimary,
    textAlign: 'center',
  },
  menuList: {
    gap: 12,
  },
  menuItem: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  menuItemPressed: {
    backgroundColor: '#F3F4F6',
  },
  menuItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemIcon: {
    marginRight: 8,
    color: palette.primary,
  },
  menuItemLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  menuItemTitleWrapper: {
    flex: 1,
  },
  menuItemChevron: {
    marginLeft: 12,
  },
  menuItemChevronIcon: {
    color: palette.textSecondary,
  },
  menuItemBody: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  menuItemDescription: {
    fontSize: 14,
    color: palette.textSecondary,
    lineHeight: 20,
  },
  menuActionList: {
    gap: 8,
  },
  menuActionButton: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  menuActionButtonPressed: {
    backgroundColor: '#EFF6FF',
    borderColor: palette.primary,
  },
  menuActionLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: palette.textPrimary,
  },
});
