import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  BackHandler,
  Dimensions,
  Easing,
  PanResponder,
} from 'react-native';

/**
 * Drawer 동작을 캡슐화한 커스텀 훅.
 * - 가로 폭 계산, 애니메이션, 제스처, 뒤로가기 처리를 담당한다.
 * - 컴포넌트는 반환된 값만 사용해 Drawer UI를 구성하면 된다.
 */
export function useDrawer({
  fullWidth = false,
  widthFraction = 0.78,
  minWidth = 260,
  maxWidth = 320,
  openDuration = 200,
  closeDuration = 200,
  dismissThreshold = 0.35,
  velocityThreshold = 0.4,
  placement = 'right',
} = {}) {
  // 화면 너비와 옵션을 토대로 Drawer의 목표 폭을 계산한다.
  const drawerWidth = useMemo(() => {
    const screenWidth = Dimensions.get('window').width;
    if (fullWidth) {
      return screenWidth;
    }

    const scaled = Math.round(screenWidth * widthFraction);
    return Math.min(maxWidth, Math.max(minWidth, scaled));
  }, [fullWidth, maxWidth, minWidth, widthFraction]);

  // Drawer의 노출 여부를 모달로 제어한다.
  const [visible, setVisible] = useState(false);
  // translateX는 Drawer 패널의 현재 위치를 나타내며 애니메이션으로 갱신한다.
  const isLeftPlacement = placement === 'left';
  const closedPosition = useMemo(
    () => (isLeftPlacement ? -drawerWidth : drawerWidth),
    [drawerWidth, isLeftPlacement]
  );

  const translateX = useRef(new Animated.Value(closedPosition)).current;
  const isAnimatingRef = useRef(false);
  const isDrawerOpenRef = useRef(false);

  useEffect(() => {
    // 화면 회전 등으로 폭이 바뀌면 Animated 값도 최신 폭으로 맞춰준다.
    translateX.setValue(closedPosition);
  }, [closedPosition, translateX]);

  // 공통 애니메이션 실행 함수 (열기/닫기 모두 동일 로직을 사용한다)
  const runAnimation = useCallback(
    (toValue, duration, callback) => {
      if (isAnimatingRef.current) {
        return;
      }

      isAnimatingRef.current = true;
      Animated.timing(translateX, {
        toValue,
        duration,
        useNativeDriver: true,
      }).start(() => {
        isAnimatingRef.current = false;
        callback?.();
      });
    },
    [translateX]
  );

  // 외부에서 호출해 Drawer를 열 수 있는 함수
  const openDrawer = useCallback(() => {
    translateX.setValue(closedPosition); // 애니메이션 시작 전 위치를 초기화
    setVisible(true);
  }, [closedPosition, translateX]);

  // Drawer 닫기 함수 (뒤로가기, 백드롭 클릭, 제스처 해제 등에서 사용)
  const closeDrawer = useCallback(() => {
    if (!isDrawerOpenRef.current && !visible) {
      return;
    }

    runAnimation(closedPosition, closeDuration, () => {
      isDrawerOpenRef.current = false;
      setVisible(false);
    });
  }, [closeDuration, closedPosition, runAnimation, visible]);

  // Modal이 뜬 직후 호출되어 Drawer를 자연스럽게 슬라이드 인
  const handleModalShow = useCallback(() => {
    runAnimation(0, openDuration, () => {
      isDrawerOpenRef.current = true;
    });
  }, [openDuration, runAnimation]);

  useEffect(() => {
    if (!visible) {
      return undefined;
    }

    // 안드로이드 하드웨어 뒤로가기 버튼을 눌렀을 때 Drawer를 닫는다.
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        closeDrawer();
        return true;
      }
    );

    return () => backHandler.remove();
  }, [closeDrawer, visible]);

  // 사용자가 패널을 드래그했을 때 닫을 수 있도록 PanResponder 구성
  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gestureState) => {
          // 수평으로 일정 거리 이상 이동했을 때만 제스처를 활성화
          const directionalDx = isLeftPlacement
            ? -gestureState.dx
            : gestureState.dx;
          return directionalDx > 5 && Math.abs(gestureState.dy) < 12;
        },
        onPanResponderMove: (_, gestureState) => {
          if (isAnimatingRef.current) {
            return;
          }

          if (isLeftPlacement) {
            const nextValue = Math.max(
              Math.min(gestureState.dx, 0),
              closedPosition
            );
            translateX.setValue(nextValue);
            return;
          }

          const nextValue = Math.min(
            Math.max(gestureState.dx, 0),
            closedPosition
          );
          translateX.setValue(nextValue);
        },
        onPanResponderRelease: (_, gestureState) => {
          const directionalDx = isLeftPlacement
            ? -gestureState.dx
            : gestureState.dx;
          const directionalVx = isLeftPlacement
            ? -gestureState.vx
            : gestureState.vx;
          const traveled = Math.min(Math.max(directionalDx, 0), drawerWidth);
          const shouldDismiss =
            traveled > drawerWidth * dismissThreshold ||
            directionalVx > velocityThreshold;

          if (shouldDismiss) {
            closeDrawer();
            return;
          }

          // 닫힘 조건을 만족하지 않으면 원래 위치로 복귀
          runAnimation(0, closeDuration);
        },
      }),
    [
      closeDrawer,
      closeDuration,
      closedPosition,
      dismissThreshold,
      drawerWidth,
      isLeftPlacement,
      runAnimation,
      translateX,
      velocityThreshold,
    ]
  );

  return {
    visible, // Modal 표시 여부
    openDrawer, // 외부에서 Drawer 열기
    closeDrawer, // 외부에서 Drawer 닫기
    handleModalShow, // Modal onShow에서 호출해 슬라이드 인 처리
    drawerWidth, // 레이아웃에서 사용할 Drawer 폭
    translateX, // Animated.View에 바인딩할 이동 값
    panHandlers: panResponder.panHandlers, // Animated.View에 붙일 제스처 핸들러
  };
}
