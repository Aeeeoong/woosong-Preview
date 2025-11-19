import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';

/**
 * 학생 관리 관련 화면들의 스택 네비게이션
 * SafeAreaView를 여기서 적용하면 모든 학생 관리 화면에 자동으로 적용됩니다.
 */
export default function StudentsLayout() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <Stack>
        <Stack.Screen
          name="roster"
          options={{ headerShown: true, title: '학생 목록' }}
        />
        <Stack.Screen
          name="support"
          options={{ headerShown: true, title: '학생 지원 요청' }}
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

