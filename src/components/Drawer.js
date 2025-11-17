import React from 'react';
import { Animated, Modal, Pressable, View, StyleSheet } from 'react-native';
import { Portal } from 'react-native-paper';

import { palette } from '../styles/globalStyles';

/**
 * 공통 Drawer 래퍼.
 * - Layout과 모달 처리를 담당하고, 실제 콘텐츠는 children으로 전달받는다.
 * - 애니메이션 값(`translateX`)과 제스처 핸들러(`panHandlers`)는 외부에서 주입한다.
 *
 * Portal.Host에 대한 안내:
 *   Drawer는 RN `Modal` 위에서 렌더링된다. 이 안에서 `react-native-paper`의 `Dialog`나 `Menu` 같은
 *   Portal 기반 컴포넌트를 사용하면, 기본적으로 가장 상위(루트)의 Portal.Host를 기준으로 오버레이를 뿌리기 때문에
 *   Drawer 뒤에 가려지는 문제가 발생한다. Drawer 내부에 Portal.Host를 둠으로써 이 영역 자체를 새로운 포털 루트로 지정하고,
 *   자식 컴포넌트에서 Portal을 사용할 때 Drawer 위로 정상적으로 콘텐츠가 노출되게 만든다.
 */
export default function Drawer({
  visible,
  onRequestClose,
  onShow,
  drawerWidth,
  translateX,
  panHandlers = {},
  placement = 'right',
  children,
}) {
  const overlayPlacementStyle =
    placement === 'left' ? styles.overlayLeft : styles.overlayRight;
  const panelPlacementStyle =
    placement === 'left' ? styles.panelLeft : styles.panelRight;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onShow={onShow}
      onRequestClose={onRequestClose}
    >
      <Portal.Host>
        <View style={[styles.overlayBase, overlayPlacementStyle]}>
          {placement === 'left' ? (
            <>
              {/* overlay 컨테이너가 row 방향이라, 왼쪽 드로어는 패널을 먼저 렌더링해야
                  동일한 flex-start 정렬 상태에서 화면 왼쪽에 붙는다. (Pressable이 앞에 오면 패널이 밀린다.) */}
              <Animated.View
                {...panHandlers}
                style={[
                  styles.panelBase,
                  panelPlacementStyle,
                  { width: drawerWidth, transform: [{ translateX }] },
                ]}
              >
                {children}
              </Animated.View>
              <Pressable
                style={styles.backdrop}
                onPress={onRequestClose}
                accessibilityRole="button"
                accessibilityLabel="드로어 닫기"
              />
            </>
          ) : (
            <>
              <Pressable
                style={styles.backdrop}
                onPress={onRequestClose}
                accessibilityRole="button"
                accessibilityLabel="드로어 닫기"
              />
              <Animated.View
                {...panHandlers}
                style={[
                  styles.panelBase,
                  panelPlacementStyle,
                  { width: drawerWidth, transform: [{ translateX }] },
                ]}
              >
                {children}
              </Animated.View>
            </>
          )}
        </View>
      </Portal.Host>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlayBase: {
    flex: 1,
    flexDirection: 'row',
  },
  overlayLeft: {
    justifyContent: 'flex-start',
  },
  overlayRight: {
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
  },
  panelBase: {
    height: '100%',
    backgroundColor: palette.surface,
    paddingVertical: 48,
    paddingHorizontal: 24,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 14,
  },
  panelLeft: {
    shadowOffset: { width: 6, height: 0 },
  },
  panelRight: {
    shadowOffset: { width: -6, height: 0 },
  },
});
