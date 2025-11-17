import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import WS_HomeScreen from '../screens/WS_HomeScreen';
import WS_StudyScreen from '../screens/WS_StudyScreen';

// import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function MainTab() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = {
            Home: focused ? 'home' : 'home-outline',
            Study: focused ? 'book' : 'book-outline',
            Profile: focused ? 'person' : 'person-outline',
          }[route.name];
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2563ff',
        tabBarInactiveTintColor: '#8e8e93',
        tabBarStyle: {
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
          backgroundColor: '#fff',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={WS_HomeScreen}
        options={{ title: '홈' }}
      />
      <Tab.Screen
        name="Study"
        component={WS_StudyScreen}
        options={{ title: '문서' }}
      />
      <Tab.Screen
        name="Profile"
        component={WS_HomeScreen}
        options={{ title: '프로필' }}
      />
    </Tab.Navigator>
  );
}
