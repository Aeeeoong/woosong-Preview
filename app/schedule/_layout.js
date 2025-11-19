import { Stack } from 'expo-router';

export default function ScheduleLayout() {
  return (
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
  );
}

