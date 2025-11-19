import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';

import AuthStack from './AuthStack';
import MainTab from './MainTab';
import DashboardOverviewScreen from '../screens/dashboard/OverviewScreen';
import DashboardAlertsScreen from '../screens/dashboard/AlertsScreen';
import StudentRosterScreen from '../screens/students/RosterScreen';
import StudentSupportScreen from '../screens/students/SupportScreen';
import ScheduleCalendarScreen from '../screens/schedule/CalendarScreen';
import ScheduleRoomsScreen from '../screens/schedule/RoomsScreen';
import SettingsProfileScreen from '../screens/settings/ProfileScreen';
import SettingsNotificationsScreen from '../screens/settings/NotificationsScreen';
import InformationBoardDetailScreen from '../screens/board/InformationBoardDetail';
import NoticeBoardDetailScreen from '../screens/board/NoticeBoardDetail';
import NoticeBoardFullScreen from '../screens/board/NoticeBoardFull';
import InformationBoardFullScreen from '../screens/board/InformationBoardFull';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { isLoggedIn } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        <>
          <Stack.Screen name="Main" component={MainTab} />
          <Stack.Screen
            name="DashboardOverview"
            component={DashboardOverviewScreen}
            options={{ headerShown: true, title: '학사 지표 요약' }}
          />
          <Stack.Screen
            name="DashboardAlerts"
            component={DashboardAlertsScreen}
            options={{ headerShown: true, title: '알림 센터' }}
          />
          <Stack.Screen
            name="StudentRoster"
            component={StudentRosterScreen}
            options={{ headerShown: true, title: '학생 목록' }}
          />
          <Stack.Screen
            name="StudentSupport"
            component={StudentSupportScreen}
            options={{ headerShown: true, title: '학생 지원 요청' }}
          />
          <Stack.Screen
            name="ScheduleCalendar"
            component={ScheduleCalendarScreen}
            options={{ headerShown: true, title: '학사 일정 표' }}
          />
          <Stack.Screen
            name="ScheduleRooms"
            component={ScheduleRoomsScreen}
            options={{ headerShown: true, title: '강의실 배정' }}
          />
          <Stack.Screen
            name="SettingsProfile"
            component={SettingsProfileScreen}
            options={{ headerShown: true, title: '계정 설정' }}
          />
          <Stack.Screen
            name="SettingsNotifications"
            component={SettingsNotificationsScreen}
            options={{ headerShown: true, title: '알림 설정' }}
          />
          <Stack.Screen
            name="InformationBoardDetail"
            component={InformationBoardDetailScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="NoticeBoardDetail"
            component={NoticeBoardDetailScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="NoticeBoardFull"
            component={NoticeBoardFullScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="InformationBoardFull"
            component={InformationBoardFullScreen}
            options={{ headerShown: false }}
          />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}
