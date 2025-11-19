import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { usePathname, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function GlobalTabBar() {
  const pathname = usePathname();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const tabs = [
    { name: 'index', route: '/', label: '홈', icon: 'home', iconOutline: 'home-outline' },
    { name: 'menu', route: '/menu', label: '메뉴', icon: 'menu', iconOutline: 'menu-outline' },
    { name: 'studentId', route: '/studentId', label: '학생증', icon: 'happy', iconOutline: 'happy-outline' },
    { name: 'attendance', route: '/attendance', label: '출결', icon: 'clipboard', iconOutline: 'clipboard-outline' },
  ];

  // 현재 경로가 탭의 경로와 일치하는지 확인 (단순 비교)
  // 주의: 중첩된 경로(예: /schedule/calendar)에서도 탭을 활성화하려면 로직 수정 필요
  // 현재는 정확히 일치하거나, 해당 탭의 하위 경로일 때 활성화하는 로직을 추가할 수 있음.
  const isFocused = (route) => {
    if (route === '/') return pathname === '/';
    return pathname.startsWith(route);
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <View style={styles.tabBar}>
        {tabs.map((tab) => {
          const focused = isFocused(tab.route);
          
          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.tabItem}
              onPress={() => router.push(tab.route)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={focused ? tab.icon : tab.iconOutline}
                size={24}
                color={focused ? '#2563ff' : '#8e8e93'}
              />
              <Text style={[styles.tabLabel, { color: focused ? '#2563ff' : '#8e8e93' }]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    // 터치 이벤트가 탭 바 영역 밖으로 새어나가지 않도록 주의
    pointerEvents: 'box-none', 
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '92%', // 좌우 여백 고려 (marginHorizontal: 15와 유사 효과)
    height: 70,
    marginBottom: 25,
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
    pointerEvents: 'auto', // 탭 바 자체는 터치 가능해야 함
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
});
