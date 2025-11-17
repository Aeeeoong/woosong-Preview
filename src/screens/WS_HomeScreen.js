import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, FlatList, StyleSheet, Text, View } from 'react-native';

import Header from '../components/Header';
import QuickLinkCarousel from '../components/QuickLinkCarousel';
import { QUICK_LINK_ITEMS } from '../data/quickLinkItems';
import { useQuickLinkActions } from '../hooks/useQuickLinkActions';
import Board from '../components/Board';
const FadeInView = (props) => {
  //props를 사용하여 컴포넌트에 전달된 스타일을 적용
  const fadeAnim = useRef(new Animated.Value(0)).current; //useEffect에서 Animated.Value를 사용하기 위해 useRef를 사용(0: 초기값, 시작값)
  useEffect(() => {
    Animated.timing(fadeAnim, {
      //fadeAnim: 변화시킬 값, 여기선 const로 선언하여 사용
      toValue: 1, //최종 값
      duration: 1000, //애니메이션 지속 시간
      useNativeDriver: true, //네이티브 드라이버 사용 여부
    }).start(); //애니메이션 시작
  }, []);

  return (
    <Animated.View
      style={[styles.fadeInBase, props.style, { opacity: fadeAnim }]}
    >
      {props.children}
    </Animated.View>
  );
};

export default function HomeScreen() {
  const [toast, setToast] = useState({ visible: false, message: '' });
  const toastTimerRef = useRef();
  /**
   * UI 로직과 내비게이션/링크 로직을 분리한 커스텀 훅.
   * - 이 훅에서 제공하는 handleQuickLinkPress를 그대로 캐러셀에 넘기면 된다.
   * - 에러 발생 시 화면의 showToast를 통해 사용자에게 알림을 준다.
   */
  const { handleQuickLinkPress } = useQuickLinkActions({
    onError: (message) => showToast(message),
  });

  /**
   * 재사용 가능한 토스트 표시 함수.
   * - 동일한 함수가 여러 번 호출되더라도 기존 타이머를 정리해 중복 표기를 방지한다.
   */
  const showToast = (message) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ visible: true, message });
    toastTimerRef.current = setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 3000);
  };

  /**
   * 컴포넌트가 언마운트될 때 실행되는 정리(clean-up) 로직.
   * - 타이머가 남아 있으면 clearTimeout을 호출해 메모리 누수와 경고를 방지한다.
   */
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const listHeaderComponent = useMemo(
    () => (
      <>
        <Header />
        <View style={styles.section}>
          <FadeInView>
            <QuickLinkCarousel
              items={QUICK_LINK_ITEMS}
              onPressItem={handleQuickLinkPress}
            />
          </FadeInView>
        </View>
        <View style={styles.section}>
          <FadeInView>
            <Board />
          </FadeInView>
        </View>
      </>
    ),
    [handleQuickLinkPress]
  );

  // const listFooterComponent = useMemo(
  //   () => <View style={styles.footerSpacer} />,
  //   []
  // );
  return (
    <View style={styles.container}>
      <FlatList
        data={[]}
        keyExtractor={(_, index) => `home-flatlist-${index}`}
        renderItem={() => null}
        ListHeaderComponent={listHeaderComponent}
        // ListFooterComponent={listFooterComponent}
        contentContainerStyle={styles.listContent}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />

      {toast.visible && (
        <View style={styles.toastContainer}>
          <Text style={styles.toastText}>{toast.message}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#f9fafb',
  },
  list: {
    flex: 1,
    width: '100%',
    backgroundColor: '#ffffff',
  },
  listContent: {
    paddingBottom: 32,
  },
  section: {
    flex: 1,
    width: '100%',
    backgroundColor: '#f0f0f0',
    padding: 24,
  },
  fadeInBase: {
    width: '100%',
  },
  toastContainer: {
    position: 'absolute',
    bottom: 32,
    left: 24,
    right: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  toastText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
});
