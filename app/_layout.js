import 'react-native-gesture-handler';
import 'react-native-reanimated';

import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider as PaperProvider } from 'react-native-paper';

import { AuthProvider } from '@context/AuthContext';

/**
 * 인증 체크를 수행하는 내부 레이아웃
 * expo-router는 파일 시스템 기반이므로 모든 화면을 자동으로 인식합니다.
 */
function RootLayoutNav() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#fff' },
        }}
      />
    </>
  );
}

import GlobalTabBar from '../src/components/ui/GlobalTabBar';

/**
 * 애플리케이션 루트 레이아웃.
 * Provider 계층을 설정하고 SafeAreaProvider를 최상위에 배치합니다.
 *
 * SafeAreaProvider는 반드시 최상위에 있어야 하며,
 * 각 화면에서는 SafeAreaView나 useSafeAreaInsets를 사용해야 합니다.
 */
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.root}>
        <PaperProvider>
          <AuthProvider>
            <RootLayoutNav />
            <GlobalTabBar />
          </AuthProvider>
        </PaperProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
