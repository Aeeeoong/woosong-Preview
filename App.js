import { StyleSheet, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider as PaperProvider } from 'react-native-paper';

import { AuthProvider } from './src/context/AuthContext';
import RootNavigator from './src/navigation/RootNavigator';

/**
 * 공통 레이아웃에 안전 영역을 적용하는 래퍼 뷰.
 *
 * - iOS/Android 양쪽에서 OS가 제공하는 안전 영역(insets)을 읽어온다.
 * - 기본 컨테이너 스타일(`styles.container`)에 OS 안전 영역 + 사용자 커스텀 여백(`styles.safeAreaPadding`)을 합산해 적용한다.
 *   → `styles.safeAreaPadding` 값을 조정하면 추가 여백을 쉽게 관리할 수 있다.
 */
function AppSafeAreaContainer({ children }) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + styles.safeAreaPadding.top,
          paddingBottom: insets.bottom + styles.safeAreaPadding.bottom,
          paddingLeft: insets.left + styles.safeAreaPadding.left,
          paddingRight: insets.right + styles.safeAreaPadding.right,
        }, // insets는 매번 변하므로 style 객체를 재구성한다.
      ]}
    >
      {children}
    </View>
  );
}

/**
 * 애플리케이션 루트 컴포넌트.
 *
 * Provider 계층 설명:
 * - `GestureHandlerRootView`: 제스처 핸들러가 정상 동작하기 위한 필수 최상위 컨테이너.
 * - `PaperProvider`: react-native-paper UI 라이브러리 테마 공급자.
 * - `AuthProvider`: 앱 전역 인증/세션 상태 Context.
 * - `SafeAreaProvider`: 안전 영역 정보를 하위 트리에 제공.
 * - `AppSafeAreaContainer`: 안전 영역 여백을 실제 뷰에 반영.
 */
export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <PaperProvider>
        <AuthProvider>
          <SafeAreaProvider>
            <AppSafeAreaContainer>
              <StatusBar style="auto" />
              <NavigationContainer>
                <RootNavigator />
              </NavigationContainer>
            </AppSafeAreaContainer>
          </SafeAreaProvider>
        </AuthProvider>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  /**
   * AppSafeAreaContainer의 기본 스타일.
   * 안전 영역 인셋을 더하기 전, 화면 전체를 채우는 베이스 레이아웃 역할을 한다.
   */
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  /**
   * 안전 영역 위에 추가로 더해줄 사용자 정의 여백.
   * 예: 상단에 12px 여유 공간이 필요하면 `top: 12`로 수정한다.
   */
  safeAreaPadding: {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
});
