import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, FlatList, StyleSheet, Text, View } from 'react-native';

import Header from '@components/Header';
import QuickLinkCarousel from '@components/QuickLinkCarousel';
import QuickLinkGrid from '@components/QuickLinkGrid';
import { QUICK_LINK_ITEMS } from '@data/quickLinkItems';
import { useQuickLinkActions } from '@hooks/useQuickLinkActions';
import Board from '@components/Board';

const FadeInView = (props) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  return <Animated.View style={[styles.fadeInBase, props.style, { opacity: fadeAnim }]}>{props.children}</Animated.View>;
};

export default function HomeScreen() {
  const [toast, setToast] = useState({ visible: false, message: '' });
  const toastTimerRef = useRef();

  const { handleQuickLinkPress } = useQuickLinkActions({
    onError: (message) => showToast(message),
  });

  const showToast = (message) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ visible: true, message });
    toastTimerRef.current = setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 3000);
  };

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
        <FadeInView>
          {/* 
            퀵 링크 그리드 컴포넌트
            - 가로 3등분 / 세로 4등분의 그리드 레이아웃 (최대 12개 아이템)
            - 각 아이템은 정사각형 형태로 아이콘과 텍스트로 구성
            - 아이템 간격은 12px로 일정하게 유지
            - 터치 시 외부 링크 또는 내부 화면으로 이동 (useQuickLinkActions 훅 사용)
          */}
          <View style={[styles.section, { backgroundColor: '#f0f0f0' }]}>
            <QuickLinkGrid items={QUICK_LINK_ITEMS.slice(0, 12)} onPressItem={handleQuickLinkPress} columns={3} gap={12} />
          </View>
          <View style={[styles.section, { backgroundColor: '#f0f0f0' }]}>
            <QuickLinkCarousel items={QUICK_LINK_ITEMS} onPressItem={handleQuickLinkPress} />
          </View>
          <View style={styles.section}>
            <Board />
          </View>
        </FadeInView>
      </>
    ),
    [handleQuickLinkPress]
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={[]}
        keyExtractor={(_, index) => `home-flatlist-${index}`}
        renderItem={() => null}
        ListHeaderComponent={listHeaderComponent}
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
    backgroundColor: '#f0f0f0',
  },
  list: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  listContent: {
    paddingBottom: 32,
  },
  section: {
    padding: 24,
  },
  fadeInBase: {},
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
