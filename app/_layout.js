import 'react-native-gesture-handler';
import 'react-native-reanimated';

import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider as PaperProvider } from 'react-native-paper';

import { AuthProvider } from '@context/AuthContext';

import { useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { useAuth } from '../src/context/AuthContext';

/**
 * 인증 체크를 수행하는 내부 레이아웃
 * expo-router는 파일 시스템 기반이므로 모든 화면을 자동으로 인식합니다.
 */
function RootLayoutNav() {
  const { isLoggedIn, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return; // 로딩 중이면 대기

    // 초기 로딩 중이거나 세그먼트가 준비되지 않았을 때는 대기
    if (!isLoggedIn && segments[0] !== '(auth)') {
      // 로그아웃 상태이고, 현재 (auth) 그룹에 있지 않다면 -> 로그인 화면으로
      router.replace('/(auth)/login');
    } else if (isLoggedIn && segments[0] === '(auth)') {
      // 로그인 상태이고, 현재 (auth) 그룹에 있다면 -> 메인 화면으로
      router.replace('/(tabs)');
    }
  }, [isLoggedIn, segments, isLoading]);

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
            {/* <GlobalTabBar /> */}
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
