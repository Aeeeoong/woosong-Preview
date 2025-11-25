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
            let iconName;

            if (route.name === 'home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'menu') {
              iconName = focused ? 'menu' : 'menu-outline';
            } else if (route.name === 'studentId') {
              iconName = focused ? 'happy' : 'happy-outline';
            } else if (route.name === 'attendance') {
              iconName = focused ? 'clipboard' : 'clipboard-outline';
            }

            return <Ionicons name={iconName} size={24} color={color} />;
          },
          tabBarActiveTintColor: '#2563ff',
          tabBarInactiveTintColor: '#8e8e93',
          tabBarStyle: {
            // display: 'none', // 글로벌 탭 바를 사용하므로 기본 탭 바 숨김
            alignItems: 'center',
            justifyContent: 'center',
            marginHorizontal: 15,
            marginBottom: 25,
            height: 70,
            borderRadius: 35,
            backgroundColor: '#ffffff',
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 4,
            },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 5,
            borderTopWidth: 0,
            paddingBottom: 0, // 패딩 제거
            paddingTop: 0,    // 패딩 제거
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '500',
            marginTop: 2, // 아이콘과 라벨 사이 간격 미세 조정
          },
          tabBarItemStyle: {
            justifyContent: 'center', // 수직 중앙 정렬의 핵심
            paddingVertical: 5,       // 내부 여백으로 균형 맞춤
          }
        })}
      >
        <Tabs.Screen name="index" options={{ href: null }} />
        <Tabs.Screen name="home" options={{ title: '홈' }} />
        <Tabs.Screen name="menu" options={{ title: '메뉴' }} />
        <Tabs.Screen name="studentId" options={{ title: '학생증' }} />
        <Tabs.Screen name="attendance" options={{ title: '출결' }} />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f9fa', // 배경색 추가하여 탭바가 더 잘 보이게 함
  },
});
