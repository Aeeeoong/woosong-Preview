# Expo Router 네비게이션 타입 가이드

## Stack은 필수가 아닙니다!

expo-router에서는 **상황에 맞는 네비게이션 타입**을 선택합니다.

## 네비게이션 타입 종류

### 1. Stack (스택 네비게이션) 📚

**언제 사용?**
- 뒤로가기 버튼이 필요한 화면
- 화면을 쌓아서 이동하는 구조
- 대부분의 일반 화면

**특징:**
- ✅ 뒤로가기 버튼 자동 제공
- ✅ 화면 히스토리 관리
- ✅ 헤더 자동 제공

**예시:**
```javascript
// app/(auth)/_layout.js
import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }} />
  );
}
```

### 2. Tabs (탭 네비게이션) 🗂️

**언제 사용?**
- 하단 탭 바가 필요한 경우
- 메인 화면들 간 전환

**특징:**
- ✅ 하단 탭 바 자동 제공
- ✅ 탭 간 빠른 전환
- ✅ 각 탭의 상태 유지

**예시:**
```javascript
// app/(tabs)/_layout.js
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="study" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
```

### 3. Drawer (드로어 네비게이션) 📱

**언제 사용?**
- 사이드 메뉴가 필요한 경우
- 많은 화면을 메뉴로 관리

**특징:**
- ✅ 왼쪽/오른쪽에서 슬라이드되는 메뉴
- ✅ 많은 화면을 한 곳에서 관리

**예시:**
```javascript
// app/(drawer)/_layout.js
import { Drawer } from 'expo-router/drawer';

export default function DrawerLayout() {
  return (
    <Drawer>
      <Drawer.Screen name="home" />
      <Drawer.Screen name="settings" />
    </Drawer>
  );
}
```

### 4. Slot (기본 레이아웃) 📦

**언제 사용?**
- 네비게이션 기능이 필요 없을 때
- 단순히 레이아웃만 적용

**특징:**
- ✅ 네비게이션 기능 없음
- ✅ 단순 레이아웃 래퍼

**예시:**
```javascript
// app/(group)/_layout.js
import { Slot } from 'expo-router';

export default function GroupLayout() {
  return (
    <View style={{ flex: 1 }}>
      <CustomHeader />
      <Slot />  {/* 하위 화면 렌더링 */}
    </View>
  );
}
```

## 현재 프로젝트 구조

### 루트 레이아웃
```javascript
// app/_layout.js
<Stack>  {/* 최상위는 보통 Stack */}
  {/* 모든 하위 그룹 자동 인식 */}
</Stack>
```

### 탭 그룹
```javascript
// app/(tabs)/_layout.js
<Tabs>  {/* 탭 네비게이션 */}
  <Tabs.Screen name="index" />
  <Tabs.Screen name="study" />
  <Tabs.Screen name="profile" />
</Tabs>
```

### 스택 그룹들
```javascript
// app/(auth)/_layout.js
<Stack>  {/* 뒤로가기 필요한 화면들 */}
  {/* login.js 자동 인식 */}
</Stack>

// app/dashboard/_layout.js
<Stack>  {/* 뒤로가기 필요한 화면들 */}
  <Stack.Screen name="overview" options={{ title: '학사 지표 요약' }} />
  <Stack.Screen name="alerts" options={{ title: '알림 센터' }} />
</Stack>
```

## 선택 가이드

| 상황 | 사용할 타입 | 예시 |
|------|------------|------|
| 뒤로가기 버튼 필요 | `Stack` | 상세 화면, 설정 화면 |
| 하단 탭 바 필요 | `Tabs` | 메인 화면들 (홈, 문서, 프로필) |
| 사이드 메뉴 필요 | `Drawer` | 많은 화면을 메뉴로 관리 |
| 네비게이션 불필요 | `Slot` | 단순 레이아웃만 필요 |

## Stack을 사용하지 않아도 되는 경우

### 1. Slot 사용 (네비게이션 불필요)
```javascript
// app/(group)/_layout.js
import { Slot } from 'expo-router';

export default function GroupLayout() {
  return (
    <View style={{ flex: 1 }}>
      <CustomHeader />
      <Slot />  {/* 네비게이션 없이 단순 렌더링 */}
    </View>
  );
}
```

### 2. Tabs만 사용 (탭 네비게이션만 필요)
```javascript
// app/(tabs)/_layout.js
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      {/* Stack 없이 Tabs만 사용 */}
    </Tabs>
  );
}
```

## 루트 레이아웃에서 Stack이 필요한 이유

```javascript
// app/_layout.js
<Stack>  {/* 최상위는 보통 Stack */}
  {/* 
    이 Stack은 모든 그룹을 감싸는 역할
    - (tabs) 그룹
    - (auth) 그룹
    - dashboard 그룹
    등등을 모두 포함
  */}
</Stack>
```

**이유:**
- 모든 그룹을 하나의 네비게이션 컨텍스트로 관리
- 그룹 간 이동을 가능하게 함
- 전역 네비게이션 옵션 설정

## 결론

### ✅ Stack은 필수가 아닙니다!

- **상황에 맞는 타입 선택:**
  - 뒤로가기 필요 → `Stack`
  - 탭 바 필요 → `Tabs`
  - 사이드 메뉴 필요 → `Drawer`
  - 네비게이션 불필요 → `Slot`

- **현재 프로젝트:**
  - 루트: `Stack` (모든 그룹 관리)
  - 탭 그룹: `Tabs` (하단 탭 바)
  - 다른 그룹들: `Stack` (뒤로가기 필요)

### 핵심 정리

1. **Stack은 선택사항** - 필요할 때만 사용
2. **타입은 목적에 맞게 선택** - Stack, Tabs, Drawer, Slot
3. **루트는 보통 Stack** - 모든 그룹을 관리하기 위해
4. **하위 그룹은 목적에 맞게** - Tabs, Stack 등 자유롭게 선택

## 참고

- [Expo Router Navigation Types](https://docs.expo.dev/router/navigating-pages/)
- [React Navigation Stack](https://reactnavigation.org/docs/stack-navigator/)
- [React Navigation Tabs](https://reactnavigation.org/docs/bottom-tab-navigator/)
- [React Navigation Drawer](https://reactnavigation.org/docs/drawer-navigator/)

