# Expo Router vs React Navigation Stack 비교

## 현재 프로젝트 구조 (React Navigation Stack)

### 구조
```
App.js
  └─ NavigationContainer
      └─ RootNavigator (Stack Navigator)
          ├─ AuthStack (로그인 전)
          │   └─ LoginScreen
          └─ MainTab (로그인 후)
              ├─ Home
              ├─ Study
              └─ Profile
          + 여러 Stack.Screen들 (DashboardOverview, StudentRoster 등)
```

### 특징
1. **명시적 설정**: 모든 화면을 `Stack.Screen`으로 수동 등록
2. **중앙 집중식**: 네비게이션 구조가 `RootNavigator.js`에 집중
3. **프로그래밍 방식**: `navigation.navigate('ScreenName')` 사용
4. **유연성**: 동적 라우팅, 조건부 네비게이션 등 세밀한 제어 가능

### 예시 코드
```javascript
// RootNavigator.js
const Stack = createNativeStackNavigator();

<Stack.Navigator>
  <Stack.Screen name="Main" component={MainTab} />
  <Stack.Screen 
    name="DashboardOverview" 
    component={DashboardOverviewScreen} 
  />
</Stack.Navigator>

// 화면에서 사용
navigation.navigate('DashboardOverview');
```

---

## Expo Router 구조

### 파일 시스템 기반 라우팅
```
app/
  ├─ _layout.js          # 루트 레이아웃
  ├─ index.js            # / (홈)
  ├─ (auth)/             # 인증 그룹
  │   ├─ _layout.js
  │   └─ login.js        # /login
  └─ (tabs)/             # 탭 그룹
      ├─ _layout.js
      ├─ index.js        # / (홈 탭)
      ├─ study.js        # /study
      └─ profile.js      # /profile
  ├─ dashboard/
  │   └─ overview.js     # /dashboard/overview
  └─ students/
      └─ roster.js       # /students/roster
```

### 특징
1. **파일 기반**: 폴더 구조가 자동으로 라우트가 됨
2. **자동 라우팅**: 파일을 만들면 자동으로 라우트 생성
3. **URL 기반**: 웹과 동일한 URL 구조 (`/dashboard/overview`)
4. **Next.js 스타일**: Next.js와 유사한 파일 시스템 라우팅

### 예시 코드
```javascript
// app/index.js
export default function HomeScreen() {
  return <View>...</View>;
}

// app/dashboard/overview.js
import { Link } from 'expo-router';

export default function OverviewScreen() {
  return (
    <Link href="/dashboard/overview">대시보드로 이동</Link>
  );
}

// 또는 프로그래밍 방식
import { useRouter } from 'expo-router';

const router = useRouter();
router.push('/dashboard/overview');
```

---

## 주요 차이점

### 1. 라우트 정의 방식

**React Navigation Stack (현재)**
```javascript
// 수동으로 모든 화면 등록
<Stack.Screen name="DashboardOverview" component={DashboardOverviewScreen} />
<Stack.Screen name="StudentRoster" component={StudentRosterScreen} />
```

**Expo Router**
```javascript
// 파일을 만들면 자동으로 라우트 생성
// app/dashboard/overview.js → /dashboard/overview
// app/students/roster.js → /students/roster
```

### 2. 네비게이션 방식

**React Navigation Stack**
```javascript
// 프로그래밍 방식만 가능
navigation.navigate('DashboardOverview');
navigation.push('StudentRoster');
```

**Expo Router**
```javascript
// URL 기반 (웹과 동일)
<Link href="/dashboard/overview">이동</Link>
router.push('/dashboard/overview');

// 타입 안전성 (TypeScript 사용 시)
router.push({
  pathname: '/dashboard/overview',
  params: { id: '123' }
});
```

### 3. 동적 라우팅

**React Navigation Stack**
```javascript
// 파라미터 전달
navigation.navigate('Detail', { id: 123, name: 'John' });

// 화면에서 받기
const { id, name } = route.params;
```

**Expo Router**
```javascript
// 파일명으로 동적 라우트 정의
// app/users/[id].js → /users/123
// app/posts/[slug].js → /posts/my-post

// 파라미터 받기
import { useLocalSearchParams } from 'expo-router';
const { id } = useLocalSearchParams();
```

### 4. 중첩 네비게이션

**React Navigation Stack (현재)**
```javascript
// RootNavigator.js에서 모든 구조 정의
<Stack.Navigator>
  <Stack.Screen name="Main" component={MainTab} />
  <Stack.Screen name="Detail" component={DetailScreen} />
</Stack.Navigator>
```

**Expo Router**
```javascript
// _layout.js로 각 레벨의 레이아웃 정의
// app/_layout.js - 루트 레이아웃
// app/(tabs)/_layout.js - 탭 레이아웃
// app/dashboard/_layout.js - 대시보드 레이아웃
```

### 5. 조건부 네비게이션

**React Navigation Stack (현재)**
```javascript
// RootNavigator.js
{isLoggedIn ? (
  <Stack.Screen name="Main" component={MainTab} />
) : (
  <Stack.Screen name="Auth" component={AuthStack} />
)}
```

**Expo Router**
```javascript
// app/_layout.js
export default function RootLayout() {
  const { isLoggedIn } = useAuth();
  
  if (!isLoggedIn) {
    return <Redirect href="/login" />;
  }
  
  return <Stack />;
}
```

---

## 장단점 비교

### React Navigation Stack (현재)

**장점:**
- ✅ 세밀한 제어 가능
- ✅ 복잡한 네비게이션 로직 처리 용이
- ✅ 조건부 네비게이션 구현 쉬움
- ✅ 타입스크립트 없이도 사용 가능
- ✅ 레거시 코드와 호환성 좋음

**단점:**
- ❌ 모든 화면을 수동 등록해야 함
- ❌ 파일 구조와 네비게이션 구조가 분리됨
- ❌ 웹 URL과 매핑이 복잡함
- ❌ 코드 중복 가능성

### Expo Router

**장점:**
- ✅ 파일 구조 = 라우트 구조 (직관적)
- ✅ 웹과 네이티브 URL 통일
- ✅ 자동 라우트 생성 (생산성 향상)
- ✅ Next.js 개발자에게 친숙
- ✅ 딥링크 설정이 간단함

**단점:**
- ❌ 파일 구조 변경이 라우트 변경을 의미
- ❌ 복잡한 조건부 네비게이션은 어려울 수 있음
- ❌ 학습 곡선 존재
- ❌ 기존 프로젝트 마이그레이션 필요

---

## 마이그레이션 예시

### 현재 구조를 Expo Router로 변환하면:

**현재:**
```
src/
  navigation/
    RootNavigator.js
    AuthStack.js
    MainTab.js
  screens/
    dashboard/
      OverviewScreen.js
    students/
      RosterScreen.js
```

**Expo Router 구조:**
```
app/
  _layout.js              # RootNavigator 역할
  index.js                # 홈 화면
  (auth)/
    _layout.js            # AuthStack 역할
    login.js
  (tabs)/
    _layout.js            # MainTab 역할
    index.js              # Home 탭
    study.js              # Study 탭
    profile.js            # Profile 탭
  dashboard/
    overview.js           # OverviewScreen
  students/
    roster.js             # RosterScreen
```

---

## 언제 무엇을 사용해야 할까?

### React Navigation Stack을 사용하는 경우:
- 기존 프로젝트가 이미 React Navigation으로 구축됨
- 복잡한 조건부 네비게이션 로직이 많음
- 파일 구조를 자유롭게 관리하고 싶음
- 웹 지원이 중요하지 않음

### Expo Router를 사용하는 경우:
- 새 프로젝트를 시작함
- 웹과 네이티브를 모두 지원해야 함
- 파일 기반 라우팅을 선호함
- Next.js 경험이 있음
- 딥링크가 중요함

---

## 결론

현재 프로젝트는 **React Navigation Stack**을 사용하고 있으며, 이는 명시적이고 세밀한 제어가 가능한 방식입니다. 

**Expo Router**는 파일 시스템 기반의 자동 라우팅을 제공하여 개발 생산성을 높이지만, 기존 프로젝트를 마이그레이션하는 데는 시간이 필요합니다.

두 방식 모두 장단점이 있으므로, 프로젝트의 요구사항과 팀의 선호도에 따라 선택하는 것이 좋습니다.

