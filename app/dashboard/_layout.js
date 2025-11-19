import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';

/**
 * 대시보드 관련 화면들의 스택 네비게이션
 * SafeAreaView를 여기서 적용하면 모든 대시보드 화면에 자동으로 적용됩니다.
 */
export default function DashboardLayout() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <Stack>
        <Stack.Screen
          name="overview"
          options={{ headerShown: true, title: '학사 지표 요약' }}
        />
        <Stack.Screen
          name="alerts"
          options={{ headerShown: true, title: '알림 센터' }}
        />
      </Stack>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
});

