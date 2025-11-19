import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * iOS와 Android 모두에서 안전 영역을 처리하는 공통 래퍼 컴포넌트
 *
 * 사용법:
 * <SafeAreaWrapper>
 *   <YourContent />
 * </SafeAreaWrapper>
 */
export default function SafeAreaWrapper({ children, style, edges = ['top', 'bottom', 'left', 'right'] }) {
  return (
    <SafeAreaView style={[styles.container, style]} edges={edges}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
