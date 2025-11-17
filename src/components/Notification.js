import React, { useMemo } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { StyleSheet } from 'react-native';
import { palette } from '../styles/globalStyles';
import RemixIcon from 'react-native-remix-icon';
import Drawer from './Drawer';
import { useDrawer } from '../hooks/useDrawer';
import NoticeMessageScreen from '../screens/notifications/NoticeMessageScreen';
const NotificationMessageScreen = React.lazy(() =>
  import('../screens/notifications/NotificationMessageScreen')
);
const SendMessageScreen = React.lazy(() =>
  import('../screens/notifications/SendMessageScreen')
);
import LazyTabs from './tabs/LazyTabs';

export default function Notification() {
  // Drawer의 열림 상태, 애니메이션 값, 제스처 핸들러 등을 한 번에 제공한다.
  // fullWidth 옵션을 true로 주면 현재 화면 너비만큼 Drawer가 펼쳐진다.
  const {
    visible,
    openDrawer,
    closeDrawer,
    handleModalShow,
    drawerWidth,
    translateX,
    panHandlers,
  } = useDrawer({ fullWidth: true, placement: 'right' });

  const tabs = useMemo(
    () => [
      {
        key: 'notice',
        label: '공지메시지',
        component: NoticeMessageScreen,
      },
      {
        key: 'alert',
        label: '알림메시지',
        component: NotificationMessageScreen,
      },
      {
        key: 'sent',
        label: '보낸메시지',
        component: SendMessageScreen,
      },
    ],
    []
  );

  return (
    <>
      {/* 헤더 영역에서 사용할 알림 버튼. 클릭하면 Drawer가 열린다. */}
      <Pressable
        style={styles.drawerTrigger}
        onPress={openDrawer}
        accessibilityRole="button"
        accessibilityLabel="알림 열기"
      >
        <Text style={styles.drawerTriggerLabel}>
          <RemixIcon name="notification-2-line" size={24} />
        </Text>
      </Pressable>

      {/* 재사용 가능한 Drawer 레이아웃에 알림 전용 콘텐츠를 전달한다. */}
      <Drawer
        visible={visible}
        onRequestClose={closeDrawer}
        onShow={handleModalShow}
        drawerWidth={drawerWidth}
        translateX={translateX}
        panHandlers={panHandlers}
        placement="right"
      >
        <View style={styles.drawerHeader}>
          <Pressable
            onPress={closeDrawer}
            style={styles.closeButtonRight}
            accessibilityRole="button"
            accessibilityLabel="알림 닫기"
          >
            <Text style={styles.drawerCloseLabel}>
              <RemixIcon name="arrow-left-line" size={30} />
            </Text>
          </Pressable>
          <Text style={[styles.drawerTitle, { paddingLeft: 20 }]}>
            알림센터
          </Text>
        </View>
        <LazyTabs
          tabs={tabs}
          initialActiveKey={tabs[0]?.key}
          containerStyle={styles.drawerContent}
          contentContainerStyle={styles.tabContent}
          suspenseFallback={
            <View style={styles.tabFallback}>
              <ActivityIndicator size="small" color={palette.primary} />
              <Text style={styles.tabFallbackText}>
                콘텐츠를 불러오는 중...
              </Text>
            </View>
          }
        />
      </Drawer>
    </>
  );
}
const styles = StyleSheet.create({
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
  drawerCloseLabel: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  drawerContent: {
    flex: 1,
    width: '100%',
  },
  closeButtonRight: {
    position: 'absolute',
    left: 0,
    top: '50%',
    transform: [{ translateY: '-50%' }],
    zIndex: 1,
  },
  tabFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  tabFallbackText: {
    fontSize: 14,
    color: palette.textSecondary,
  },
  tabContent: {
    flex: 1,
    width: '100%',
  },
});
