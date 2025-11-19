import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';

/**
 * 일정 관련 화면들의 스택 네비게이션
 * SafeAreaView를 여기서 적용하면 모든 일정 화면에 자동으로 적용됩니다.
 */
export default function ScheduleLayout() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <Stack>
        <Stack.Screen
          name="calendar"
          options={{ headerShown: true, title: '학사 일정 표' }}
        />
        <Stack.Screen
          name="rooms"
          options={{ headerShown: true, title: '강의실 배정' }}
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

