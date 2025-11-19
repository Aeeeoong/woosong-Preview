import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';

/**
 * 설정 관련 화면들의 스택 네비게이션
 * SafeAreaView를 여기서 적용하면 모든 설정 화면에 자동으로 적용됩니다.
 */
export default function SettingsLayout() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <Stack>
        <Stack.Screen
          name="profile"
          options={{ headerShown: true, title: '계정 설정' }}
        />
        <Stack.Screen
          name="notifications"
          options={{ headerShown: true, title: '알림 설정' }}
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

