import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';

/**
 * 하단 탭 네비게이션 레이아웃
 *
 * iOS 표준에 따라 탭 바는 홈 인디케이터 위에 배치되지만,
 * 하단 Safe Area를 고려하여 적절한 패딩을 적용합니다.
 *
 * SafeAreaView를 여기서 적용하면 모든 탭 화면에 자동으로 적용됩니다.
 */
export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <Tabs
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName = {
              index: focused ? 'home' : 'home-outline',
              study: focused ? 'book' : 'book-outline',
              profile: focused ? 'person' : 'person-outline',
            }[route.name];

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#2563ff',
          tabBarInactiveTintColor: '#8e8e93',
          tabBarStyle: {
            height: 64 + insets.bottom, // Safe Area 하단 inset 추가
            paddingBottom: Math.max(insets.bottom, 8), // 최소 8px, Safe Area가 더 크면 그 값 사용
            paddingTop: 6,
            backgroundColor: '#fff',
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
        })}
      >
        <Tabs.Screen name="index" options={{ title: '홈' }} />
        <Tabs.Screen name="study" options={{ title: '문서' }} />
        <Tabs.Screen name="profile" options={{ title: '프로필' }} />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
});
