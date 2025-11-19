# 🌐 Global Tab Bar (전역 탭 바) 가이드

이 문서는 앱의 모든 화면에서 항상 하단에 떠 있는 **Global Tab Bar**의 구현 원리와 사용법을 신입 개발자의 눈높이에서 설명합니다.

---

## 1. 왜 만들었나요? (The "Why")

### ❌ 기존 `Tabs` 네비게이터의 한계
`app/(tabs)/_layout.js`에서 사용하는 `Tabs`는 **"자기 자식들(Home, Menu 등)"**에게만 탭 바를 보여줍니다.
만약 `(tabs)` 폴더 밖에 있는 `schedule/calendar.js` 같은 페이지로 이동하면, 네비게이터의 관할 구역을 벗어난 것이라 탭 바가 사라집니다.

### ✅ 해결책: Global Tab Bar
우리는 **"어디를 가든 항상 떠 있는 스티커"** 같은 탭 바가 필요했습니다.
그래서 네비게이션 기능은 뺀, **순수 UI 컴포넌트**를 만들어 앱의 최상위(`app/_layout.js`)에 붙였습니다.

---

## 2. 개념 비교: Navigator vs UI Component

| 구분 | `Tabs` (기존) | `GlobalTabBar` (신규) |
| :--- | :--- | :--- |
| **정체** | **관리자 (Manager)** | **스티커 (UI View)** |
| **역할** | 화면 전환, 뒤로 가기 관리, 상태 관리 | 그냥 보여주고, 클릭하면 이동 명령만 내림 |
| **위치** | `app/(tabs)` 폴더 내부 | `app/_layout.js` (최상위) |
| **특징** | 자기 구역 벗어나면 사라짐 | **모든 화면 위에 항상 떠 있음** |

---

## 3. 구현 로직 (How it works)

`src/components/ui/GlobalTabBar.js`의 핵심 로직은 아주 단순합니다.

### 1) 현재 위치 파악하기 (`usePathname`)
"지금 내가 어디 있지?"를 알기 위해 `usePathname()` 훅을 사용합니다.
```javascript
const pathname = usePathname(); // 예: "/menu" 또는 "/schedule/calendar"
```

### 2) 색칠하기 (Active State)
현재 주소(`pathname`)가 버튼의 주소와 일치하면 파란색으로 칠합니다.
```javascript
// 내 주소가 '/menu'로 시작하니?
const isFocused = (route) => pathname.startsWith(route);
```

### 3) 이동하기 (`useRouter`)
버튼을 누르면 `router.push()`를 통해 해당 페이지로 이동합니다.
```javascript
onPress={() => router.push('/menu')}
```

---

## 4. 적용 방법 (Usage)

### 1단계: 컴포넌트 배치
`app/_layout.js` (앱의 대문)에 `GlobalTabBar`를 배치합니다. `position: absolute`로 설정되어 있어 다른 화면들 위에 둥둥 떠 있게 됩니다.

```javascript
// app/_layout.js
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      {/* ... 다른 Provider들 ... */}
        <RootLayoutNav /> {/* 실제 화면들 */}
        <GlobalTabBar />  {/* 그 위에 얹은 탭 바 */}
    </SafeAreaProvider>
  );
}
```

### 2단계: 기존 탭 바 숨기기
이제 탭 바가 두 개가 되면 안 되니까, `app/(tabs)/_layout.js`에 있는 원래 탭 바는 숨깁니다.
```javascript
// app/(tabs)/_layout.js
tabBarStyle: {
  display: 'none', // 쉿! 숨겨두기
}
```

---

## 요약

> **"기존 `Tabs`는 '화면 관리자'라서 자기 구역을 벗어나면 사라지지만, `GlobalTabBar`는 최상위에 붙여놓은 '스티커'라서 어디를 가든 계속 보이는 것입니다."**
