# Expo Router 마이그레이션 가이드

## 개요
React Navigation Stack에서 Expo Router로 마이그레이션하는 작업 가이드입니다.

---

## 변경할 파일 목록

### 1. 새로 생성할 파일 (총 20개)

#### app/ 폴더 구조
```
app/
  ├─ _layout.js                    # 루트 레이아웃
  ├─ index.js                      # 홈 리다이렉트
  ├─ (auth)/
  │   ├─ _layout.js                # 인증 스택 레이아웃
  │   └─ login.js                  # LoginScreen
  ├─ (tabs)/
  │   ├─ _layout.js                # 탭 네비게이터
  │   ├─ index.js                  # WS_HomeScreen (Home 탭)
  │   ├─ study.js                  # WS_StudyScreen (Study 탭)
  │   └─ profile.js                # WS_HomeScreen (Profile 탭)
  ├─ dashboard/
  │   ├─ _layout.js                # 대시보드 스택
  │   ├─ overview.js               # OverviewScreen
  │   └─ alerts.js                 # AlertsScreen
  ├─ students/
  │   ├─ _layout.js                # 학생 스택
  │   ├─ roster.js                 # RosterScreen
  │   └─ support.js                 # SupportScreen
  ├─ schedule/
  │   ├─ _layout.js                # 일정 스택
  │   ├─ calendar.js                # CalendarScreen
  │   └─ rooms.js                  # RoomsScreen
  ├─ settings/
  │   ├─ _layout.js                # 설정 스택
  │   ├─ profile.js                # ProfileScreen
  │   └─ notifications.js          # NotificationsScreen
  └─ board/
      ├─ _layout.js                # 게시판 스택
      ├─ information/
      │   ├─ [id].js               # InformationBoardDetail (동적)
      │   └─ full.js               # InformationBoardFull
      └─ notice/
          ├─ [id].js               # NoticeBoardDetail (동적)
          └─ full.js               # NoticeBoardFull
```

---

### 2. 수정할 파일 (총 27개)

#### 루트 파일 (3개)
- `App.js` - NavigationContainer 제거, Provider만 유지
- `index.js` - expo-router/entry로 변경 또는 삭제
- `package.json` - main 필드를 "expo-router/entry"로 변경

#### 화면 파일 (17개)
모든 화면 파일을 app/ 구조로 이동하고 네비게이션 코드 변경:

**인증**
- `src/screens/LoginScreen.js` → `app/(auth)/login.js`
  - 변경: 네비게이션 코드 없음 (그대로 유지)

**탭 화면**
- `src/screens/WS_HomeScreen.js` → `app/(tabs)/index.js` (Home 탭)
- `src/screens/WS_HomeScreen.js` → `app/(tabs)/profile.js` (Profile 탭)
- `src/screens/WS_StudyScreen.js` → `app/(tabs)/study.js`

**대시보드**
- `src/screens/dashboard/OverviewScreen.js` → `app/dashboard/overview.js`
- `src/screens/dashboard/AlertsScreen.js` → `app/dashboard/alerts.js`

**학생**
- `src/screens/students/RosterScreen.js` → `app/students/roster.js`
- `src/screens/students/SupportScreen.js` → `app/students/support.js`

**일정**
- `src/screens/schedule/CalendarScreen.js` → `app/schedule/calendar.js`
- `src/screens/schedule/RoomsScreen.js` → `app/schedule/rooms.js`

**설정**
- `src/screens/settings/ProfileScreen.js` → `app/settings/profile.js`
- `src/screens/settings/NotificationsScreen.js` → `app/settings/notifications.js`

**게시판**
- `src/screens/board/InformationBoardDetail.js` → `app/board/information/[id].js`
  - 변경: `route.params.postId` → `useLocalSearchParams().id`
  - 변경: `navigation.goBack()` → `router.back()`
- `src/screens/board/InformationBoardFull.js` → `app/board/information/full.js`
  - 변경: `navigation.navigate()` → `router.push()`
  - 변경: `navigation.goBack()` → `router.back()`
- `src/screens/board/NoticeBoardDetail.js` → `app/board/notice/[id].js`
  - 변경: `route.params.postId` → `useLocalSearchParams().id`
  - 변경: `navigation.goBack()` → `router.back()`
- `src/screens/board/NoticeBoardFull.js` → `app/board/notice/full.js`
  - 변경: `navigation.navigate()` → `router.push()`
  - 변경: `navigation.goBack()` → `router.back()`

#### 컴포넌트 및 훅 (7개)
- `src/components/Board.js`
  - 변경: `useNavigation()` → `useRouter()`
  - 변경: `navigation.navigate()` → `router.push()`

- `src/components/Menu.js`
  - 변경: `useNavigation()` → `useRouter()`
  - 변경: `navigation.navigate()` → `router.push()`
  - 변경: screen 이름을 경로로 변환 (예: 'DashboardOverview' → '/dashboard/overview')

- `src/hooks/useQuickLinkActions.js`
  - 변경: `useNavigation()` → `useRouter()`
  - 변경: `navigation.navigate()` → `router.push()`

- `src/screens/board/InformationBoard.js` (컴포넌트로 사용)
  - 변경: `useNavigation()` → `useRouter()`
  - 변경: `navigation.navigate('InformationBoardDetail', { postId })` → `router.push({ pathname: '/board/information/[id]', params: { id: postId } })`

- `src/screens/board/NoticeBoard.js` (컴포넌트로 사용)
  - 변경: `useNavigation()` → `useRouter()`
  - 변경: `navigation.navigate('NoticeBoardDetail', { postId })` → `router.push({ pathname: '/board/notice/[id]', params: { id: postId } })`

---

## 주요 변경 사항

### 1. 네비게이션 훅 변경

**Before (React Navigation)**
```javascript
import { useNavigation, useRoute } from '@react-navigation/native';

const navigation = useNavigation();
const route = useRoute();
const { postId } = route.params || {};

navigation.navigate('ScreenName', { param: 'value' });
navigation.goBack();
```

**After (Expo Router)**
```javascript
import { useRouter, useLocalSearchParams } from 'expo-router';

const router = useRouter();
const { id } = useLocalSearchParams();

router.push('/path/to/screen');
router.push({ pathname: '/board/[id]', params: { id: '123' } });
router.back();
```

### 2. 동적 라우트 파라미터

**Before**
```javascript
// RootNavigator.js에서 등록
<Stack.Screen name="InformationBoardDetail" component={InformationBoardDetail} />

// 화면에서 사용
navigation.navigate('InformationBoardDetail', { postId: item.id });

// 상세 화면에서 받기
const { postId } = route.params || {};
```

**After**
```javascript
// 파일 구조: app/board/information/[id].js
// 자동으로 /board/information/123 같은 경로 생성

// 화면에서 이동
router.push({ pathname: '/board/information/[id]', params: { id: item.id } });
// 또는
router.push(`/board/information/${item.id}`);

// 상세 화면에서 받기
const { id } = useLocalSearchParams();
```

### 3. 스크린 이름 → 경로 매핑

**Before**
```javascript
navigation.navigate('DashboardOverview');
navigation.navigate('StudentRoster');
navigation.navigate('NoticeBoardFull');
```

**After**
```javascript
router.push('/dashboard/overview');
router.push('/students/roster');
router.push('/board/notice/full');
```

### 4. 탭 네비게이션

**Before**
```javascript
// MainTab.js
const Tab = createBottomTabNavigator();
<Tab.Navigator>
  <Tab.Screen name="Home" component={WS_HomeScreen} />
  <Tab.Screen name="Study" component={WS_StudyScreen} />
</Tab.Navigator>
```

**After**
```javascript
// app/(tabs)/_layout.js
import { Tabs } from 'expo-router';

<Tabs>
  <Tabs.Screen name="index" options={{ title: '홈' }} />
  <Tabs.Screen name="study" options={{ title: '문서' }} />
  <Tabs.Screen name="profile" options={{ title: '프로필' }} />
</Tabs>
```

### 5. 인증 체크

**Before**
```javascript
// RootNavigator.js
const { isLoggedIn } = useAuth();
{isLoggedIn ? (
  <Stack.Screen name="Main" component={MainTab} />
) : (
  <Stack.Screen name="Auth" component={AuthStack} />
)}
```

**After**
```javascript
// app/_layout.js
import { Redirect } from 'expo-router';

export default function RootLayout() {
  const { isLoggedIn } = useAuth();
  
  if (!isLoggedIn) {
    return <Redirect href="/login" />;
  }
  
  return <Slot />;
}
```

---

## 단계별 마이그레이션 순서

1. **package.json 수정** - main 필드 변경
2. **app/ 폴더 구조 생성** - 모든 _layout.js 파일 생성
3. **루트 파일 수정** - App.js, index.js 수정
4. **화면 파일 이동 및 변환** - 모든 화면을 app/ 구조로 이동
5. **컴포넌트 수정** - Navigation 사용하는 컴포넌트들 수정
6. **테스트** - 각 화면 이동 및 파라미터 전달 테스트

---

## 주의사항

1. **경로 참조 변경**: 모든 import 경로가 `src/`에서 `../../` 또는 상대 경로로 변경됨
2. **스크린 이름 매핑**: Menu.js의 screen 이름들을 경로로 변환해야 함
3. **동적 라우트**: `[id].js` 파일명 사용 시 파라미터는 `id`로 받아야 함
4. **그룹 라우트**: `(auth)`, `(tabs)` 같은 괄호는 URL에 포함되지 않음
5. **기존 navigation 폴더**: 마이그레이션 후 `src/navigation/` 폴더는 삭제 가능

---

## 완료 체크리스트

- [x] package.json main 필드 변경
- [x] app/ 폴더 구조 생성
- [x] 모든 _layout.js 파일 생성
- [x] App.js 수정 (NavigationContainer 제거)
- [x] index.js는 expo-router/entry가 자동 처리
- [x] 모든 화면 파일 이동 및 변환
- [x] Board.js 수정
- [x] Menu.js 수정 (screen → path 변환)
- [x] useQuickLinkActions.js 수정
- [x] InformationBoard.js 수정
- [x] NoticeBoard.js 수정
- [x] 모든 Detail 화면 파라미터 수정
- [ ] 테스트: 로그인 → 홈 → 각 화면 이동
- [ ] 테스트: 게시판 상세 화면 파라미터 전달
- [ ] 테스트: 뒤로가기 동작 확인

## 마이그레이션 완료

모든 파일이 성공적으로 마이그레이션되었습니다. 

### 다음 단계

1. **의존성 설치**: `npm install` 또는 `yarn install` 실행
2. **앱 실행**: `npm start` 또는 `expo start` 실행
3. **테스트**: 각 화면 이동 및 네비게이션 동작 확인

### 주의사항

- 기존 `src/navigation/` 폴더는 더 이상 사용되지 않지만, 참고를 위해 유지할 수 있습니다.
- `App.js`는 호환성을 위해 유지되지만 실제로는 사용되지 않습니다.
- 모든 네비게이션은 이제 `app/` 폴더 구조를 따릅니다.

