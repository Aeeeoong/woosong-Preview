# React Navigation Stack 구조 가이드

## 📋 목차

1. [현재 구조](#현재-구조)
2. [Detail에서 추가 화면으로 이동하는 경우](#detail에서-추가-화면으로-이동하는-경우)
3. [Stack 구조 작성 방법](#stack-구조-작성-방법)
4. [실제 예시](#실제-예시)
5. [네비게이션 흐름](#네비게이션-흐름)

---

## 현재 구조

### 현재 RootNavigator.js 구조

```javascript
<Stack.Navigator>
  <Stack.Screen name="Main" component={MainTab} />
  <Stack.Screen name="NoticeBoardDetail" component={NoticeBoardDetailScreen} />
  <Stack.Screen name="InformationBoardDetail" component={InformationBoardDetailScreen} />
  <Stack.Screen name="NoticeBoardFull" component={NoticeBoardFullScreen} />
  <Stack.Screen name="InformationBoardFull" component={InformationBoardFullScreen} />
</Stack.Navigator>
```

### 현재 네비게이션 흐름

```
홈 화면 (Main)
  ↓ (게시글 클릭)
NoticeBoardDetail / InformationBoardDetail
  ↓ (뒤로가기)
홈 화면 (Main)
```

---

## Detail에서 추가 화면으로 이동하는 경우

### 예시 시나리오

1. **게시글 수정 화면**
   - NoticeBoardDetail → NoticeBoardEdit
   - InformationBoardDetail → InformationBoardEdit

2. **댓글 화면**
   - NoticeBoardDetail → NoticeBoardComments
   - InformationBoardDetail → InformationBoardComments

3. **첨부파일 화면**
   - NoticeBoardDetail → NoticeBoardAttachments

4. **공유/신고 화면**
   - NoticeBoardDetail → NoticeBoardShare

---

## Stack 구조 작성 방법

### 방법 1: 같은 Stack에 추가 (권장)

**가장 간단하고 권장되는 방법입니다.**

```javascript
// RootNavigator.js
import NoticeBoardEditScreen from '../screens/board/NoticeBoardEdit';
import NoticeBoardCommentsScreen from '../screens/board/NoticeBoardComments';
import InformationBoardEditScreen from '../screens/board/InformationBoardEdit';

export default function RootNavigator() {
  const { isLoggedIn } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        <>
          <Stack.Screen name="Main" component={MainTab} />
          
          {/* 기존 화면들 */}
          <Stack.Screen
            name="NoticeBoardDetail"
            component={NoticeBoardDetailScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="InformationBoardDetail"
            component={InformationBoardDetailScreen}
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
          
          {/* Detail에서 이동하는 추가 화면들 */}
          <Stack.Screen
            name="NoticeBoardEdit"
            component={NoticeBoardEditScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="NoticeBoardComments"
            component={NoticeBoardCommentsScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="InformationBoardEdit"
            component={InformationBoardEditScreen}
            options={{ headerShown: false }}
          />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}
```

### 방법 2: 중첩 Stack 사용 (복잡한 경우)

**여러 단계의 네비게이션이 필요한 경우에만 사용합니다.**

```javascript
// BoardStack.js (새 파일)
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

export default function BoardStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="NoticeBoardDetail"
        component={NoticeBoardDetailScreen}
      />
      <Stack.Screen
        name="NoticeBoardEdit"
        component={NoticeBoardEditScreen}
      />
      <Stack.Screen
        name="NoticeBoardComments"
        component={NoticeBoardCommentsScreen}
      />
    </Stack.Navigator>
  );
}

// RootNavigator.js
import BoardStack from './BoardStack';

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Main" component={MainTab} />
      <Stack.Screen name="BoardStack" component={BoardStack} />
    </Stack.Navigator>
  );
}
```

> ⚠️ **주의**: 중첩 Stack은 복잡성을 증가시키므로, 대부분의 경우 방법 1을 권장합니다.

---

## 실제 예시

### 예시 1: 게시글 수정 화면 추가

#### 1단계: 화면 컴포넌트 생성

```javascript
// src/screens/board/NoticeBoardEdit.js
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import RemixIcon from 'react-native-remix-icon';
import { palette } from '../../styles/globalStyles';

export default function NoticeBoardEdit() {
  const navigation = useNavigation();
  const route = useRoute();
  const { postId } = route.params || {};

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <RemixIcon
            name="arrow-left-line"
            size={24}
            color={palette.textPrimary}
          />
        </Pressable>
        <Text style={styles.headerTitle}>공지사항 수정</Text>
      </View>
      {/* 수정 폼 내용 */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: palette.surface,
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: palette.textPrimary,
  },
});
```

#### 2단계: RootNavigator에 등록

```javascript
// RootNavigator.js
import NoticeBoardEditScreen from '../screens/board/NoticeBoardEdit';

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        <>
          {/* 기존 화면들 */}
          <Stack.Screen
            name="NoticeBoardDetail"
            component={NoticeBoardDetailScreen}
            options={{ headerShown: false }}
          />
          
          {/* 새로 추가 */}
          <Stack.Screen
            name="NoticeBoardEdit"
            component={NoticeBoardEditScreen}
            options={{ headerShown: false }}
          />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}
```

#### 3단계: Detail 화면에서 이동

```javascript
// NoticeBoardDetail.js
export default function NoticeBoardDetail() {
  const navigation = useNavigation();
  const route = useRoute();
  const { postId } = route.params || {};

  return (
    <View style={styles.container}>
      {/* 기존 내용 */}
      
      {/* 수정 버튼 추가 */}
      <Pressable
        style={styles.editButton}
        onPress={() => {
          navigation.navigate('NoticeBoardEdit', { postId });
        }}
      >
        <Text>수정</Text>
      </Pressable>
    </View>
  );
}
```

---

## 네비게이션 흐름

### 시나리오 1: 단순한 흐름

```
홈 화면 (Main)
  ↓ (게시글 클릭)
NoticeBoardDetail
  ↓ (수정 버튼 클릭)
NoticeBoardEdit
  ↓ (저장 후 뒤로가기)
NoticeBoardDetail
  ↓ (뒤로가기)
홈 화면 (Main)
```

### 시나리오 2: 여러 단계 이동

```
홈 화면 (Main)
  ↓
NoticeBoardDetail
  ↓ (댓글 버튼)
NoticeBoardComments
  ↓ (댓글 작성)
NoticeBoardCommentWrite
  ↓ (저장)
NoticeBoardComments
  ↓ (뒤로가기)
NoticeBoardDetail
  ↓ (뒤로가기)
홈 화면 (Main)
```

### Stack 구조

```
Stack Navigator
├── Main (홈)
├── NoticeBoardDetail
├── NoticeBoardEdit
├── NoticeBoardComments
└── NoticeBoardCommentWrite
```

---

## 주의사항

### 1. 화면 이름 규칙

**일관성 있는 네이밍을 사용하세요:**

```javascript
// ✅ 좋은 예시
NoticeBoardDetail
NoticeBoardEdit
NoticeBoardComments
NoticeBoardAttachments

// ❌ 나쁜 예시
NoticeDetail
EditNotice
NoticeComments
Attachments
```

### 2. params 전달

**필요한 데이터를 params로 전달하세요:**

```javascript
// Detail에서 Edit로 이동
navigation.navigate('NoticeBoardEdit', {
  postId: post.id,
  initialTitle: post.title,
  initialContent: post.content,
});

// Edit 화면에서 받기
const route = useRoute();
const { postId, initialTitle, initialContent } = route.params || {};
```

### 3. 뒤로가기 처리

**두 가지 방법이 있습니다:**

```javascript
// 방법 1: goBack() - 이전 화면으로
navigation.goBack();

// 방법 2: navigate() - 특정 화면으로
navigation.navigate('NoticeBoardDetail', { postId });
```

### 4. 화면 순서

**Stack에 등록하는 순서는 중요하지 않습니다.** React Navigation은 화면 이름으로 매칭합니다.

```javascript
// 이렇게 해도 됩니다
<Stack.Screen name="NoticeBoardEdit" ... />
<Stack.Screen name="NoticeBoardDetail" ... />
```

---

## 완성된 예시 코드

### RootNavigator.js (완성본)

```javascript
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

// Board 관련 화면들
import InformationBoardDetailScreen from '../screens/board/InformationBoardDetail';
import NoticeBoardDetailScreen from '../screens/board/NoticeBoardDetail';
import NoticeBoardFullScreen from '../screens/board/NoticeBoardFull';
import InformationBoardFullScreen from '../screens/board/InformationBoardFull';

// Board Detail에서 이동하는 추가 화면들
import NoticeBoardEditScreen from '../screens/board/NoticeBoardEdit';
import NoticeBoardCommentsScreen from '../screens/board/NoticeBoardComments';
import InformationBoardEditScreen from '../screens/board/InformationBoardEdit';
import InformationBoardCommentsScreen from '../screens/board/InformationBoardComments';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { isLoggedIn } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        <>
          <Stack.Screen name="Main" component={MainTab} />
          
          {/* Dashboard 화면들 */}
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
          
          {/* Student 화면들 */}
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
          
          {/* Schedule 화면들 */}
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
          
          {/* Settings 화면들 */}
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
          
          {/* Board 전체 목록 화면들 */}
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
          
          {/* Board 상세 화면들 */}
          <Stack.Screen
            name="NoticeBoardDetail"
            component={NoticeBoardDetailScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="InformationBoardDetail"
            component={InformationBoardDetailScreen}
            options={{ headerShown: false }}
          />
          
          {/* Board Detail에서 이동하는 추가 화면들 */}
          <Stack.Screen
            name="NoticeBoardEdit"
            component={NoticeBoardEditScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="NoticeBoardComments"
            component={NoticeBoardCommentsScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="InformationBoardEdit"
            component={InformationBoardEditScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="InformationBoardComments"
            component={InformationBoardCommentsScreen}
            options={{ headerShown: false }}
          />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}
```

---

## 요약

### 핵심 포인트

1. **같은 Stack에 추가**: Detail에서 이동하는 화면도 같은 `Stack.Navigator`에 추가하면 됩니다.
2. **화면 이름 규칙**: 일관성 있는 네이밍을 사용하세요.
3. **params 전달**: 필요한 데이터를 `navigation.navigate()`의 두 번째 인자로 전달하세요.
4. **순서는 중요하지 않음**: Stack에 등록하는 순서는 상관없습니다.

### 권장 구조

```
RootNavigator (Stack.Navigator)
├── Main
├── BoardFull 화면들
├── BoardDetail 화면들
└── BoardDetail에서 이동하는 화면들
```

이렇게 하면 자연스러운 네비게이션 흐름을 만들 수 있습니다!

