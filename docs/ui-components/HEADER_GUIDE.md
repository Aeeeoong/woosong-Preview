# 헤더 구현 가이드 - 업계 표준

## 현재 프로젝트 상황

### 1. 탭 화면 (커스텀 헤더)
- `headerShown: false` + 커스텀 `Header` 컴포넌트 사용
- 로고, 알림, 메뉴 버튼 등 복잡한 UI 필요

### 2. 일반 화면 (기본 헤더)
- `headerShown: true` + expo-router 기본 헤더 사용
- 간단한 제목과 뒤로가기 버튼만 필요

## 업계 표준 방식

### 방식 1: 기본 헤더 사용 (권장) ⭐

**언제 사용?**
- 간단한 제목과 뒤로가기 버튼만 필요한 경우
- 대부분의 일반 화면

**장점:**
- ✅ 자동으로 뒤로가기 버튼 제공
- ✅ 네비게이션 상태 관리 자동
- ✅ iOS/Android 네이티브 스타일 자동 적용
- ✅ 코드가 간단하고 유지보수 쉬움
- ✅ 접근성(Accessibility) 자동 지원

**예시:**
```javascript
// app/dashboard/_layout.js
<Stack>
  <Stack.Screen 
    name="overview" 
    options={{ 
      headerShown: true, 
      title: '학사 지표 요약' 
    }} 
  />
</Stack>
```

### 방식 2: 커스텀 헤더 사용

**언제 사용?**
- 복잡한 UI가 필요한 경우 (로고, 여러 버튼, 검색바 등)
- 브랜드 디자인이 중요한 메인 화면
- 기본 헤더로 구현 불가능한 특수한 레이아웃

**장점:**
- ✅ 완전한 디자인 자유도
- ✅ 복잡한 인터랙션 구현 가능

**단점:**
- ❌ 뒤로가기 버튼 수동 구현 필요
- ❌ 네비게이션 상태 관리 수동 처리
- ❌ 더 많은 코드 필요

**예시:**
```javascript
// app/(tabs)/_layout.js
<Stack screenOptions={{ headerShown: false }} />

// app/(tabs)/index.js
import Header from '@components/Header';

export default function HomeScreen() {
  return (
    <View>
      <Header />  {/* 커스텀 헤더 */}
      {/* 화면 내용 */}
    </View>
  );
}
```

## 업계 표준 권장사항

### ✅ 권장: 기본 헤더 + 필요시 커스터마이징

```javascript
// app/dashboard/_layout.js
<Stack
  screenOptions={{
    headerShown: true,
    headerStyle: {
      backgroundColor: '#fff',
    },
    headerTintColor: '#000',
    headerTitleStyle: {
      fontWeight: 'bold',
    },
    // 필요시 커스텀 헤더 컴포넌트 사용
    header: (props) => <CustomHeader {...props} />,
  }}
>
  <Stack.Screen name="overview" />
</Stack>
```

### ✅ 권장: 하이브리드 접근

1. **메인 화면 (탭)**: 커스텀 헤더
   - 브랜드 로고, 복잡한 UI 필요
   - `headerShown: false` + 커스텀 컴포넌트

2. **서브 화면 (스택)**: 기본 헤더
   - 간단한 제목과 뒤로가기만 필요
   - `headerShown: true` + 기본 헤더

## 현재 프로젝트 권장 개선

### 현재 상태 (이미 잘 되어 있음!)

```javascript
// ✅ 탭 화면: 커스텀 헤더
app/(tabs)/_layout.js
headerShown: false
→ 각 화면에서 Header 컴포넌트 사용

// ✅ 일반 화면: 기본 헤더
app/dashboard/_layout.js
headerShown: true, title: '학사 지표 요약'
→ expo-router 기본 헤더 사용
```

### 추가 개선 가능 사항

#### 1. 기본 헤더 스타일 통일

```javascript
// app/_layout.js 또는 각 _layout.js
<Stack
  screenOptions={{
    headerShown: true,
    headerStyle: {
      backgroundColor: '#fff',
      elevation: 0, // Android 그림자 제거
      shadowOpacity: 0, // iOS 그림자 제거
    },
    headerTintColor: '#000',
    headerTitleStyle: {
      fontWeight: '700',
      fontSize: 18,
    },
    headerBackTitleVisible: false, // iOS 뒤로가기 텍스트 숨김
  }}
>
```

#### 2. 커스텀 헤더에 뒤로가기 추가 (필요시)

```javascript
// src/components/Header.js
import { useRouter } from 'expo-router';

export default function Header({ showBackButton = false }) {
  const router = useRouter();
  
  return (
    <View style={styles.headerContainer}>
      {showBackButton && (
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" />
        </Pressable>
      )}
      {/* 나머지 헤더 내용 */}
    </View>
  );
}
```

## 비교표

| 항목 | 기본 헤더 | 커스텀 헤더 |
|------|----------|------------|
| **구현 난이도** | ⭐ 쉬움 | ⭐⭐ 보통 |
| **코드 양** | 적음 | 많음 |
| **뒤로가기** | 자동 | 수동 구현 |
| **디자인 자유도** | 제한적 | 완전 자유 |
| **유지보수** | 쉬움 | 보통 |
| **네이티브 스타일** | 자동 | 수동 |
| **접근성** | 자동 | 수동 |

## 결론

### 현재 프로젝트는 이미 업계 표준을 따르고 있습니다! ✅

1. **메인 화면 (탭)**: 커스텀 헤더 사용 ✅
   - 복잡한 UI 필요 → 적절한 선택

2. **서브 화면 (스택)**: 기본 헤더 사용 ✅
   - 간단한 제목만 필요 → 적절한 선택

### 추가 권장사항

- 기본 헤더 스타일을 통일하면 더 일관된 UX 제공
- 필요시 기본 헤더를 커스터마이징 (header prop 사용)
- 커스텀 헤더는 정말 필요한 경우에만 사용

## 참고 자료

- [Expo Router Header Options](https://docs.expo.dev/router/navigating-pages/#headers)
- [React Navigation Header](https://reactnavigation.org/docs/stack-navigator/#header)
- [iOS Human Interface Guidelines - Navigation](https://developer.apple.com/design/human-interface-guidelines/navigation)
- [Material Design - App Bars](https://material.io/components/app-bars-top)

