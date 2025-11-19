# Safe Area 가이드

iOS와 Android 모두에서 안전 영역(Safe Area)을 올바르게 처리하는 방법입니다.

## 구조

### 1. 루트 레이아웃 (`app/_layout.js`)
- `SafeAreaProvider`를 최상위에 배치
- 모든 하위 컴포넌트에서 Safe Area 정보를 사용할 수 있도록 함

```javascript
<SafeAreaProvider>
  <GestureHandlerRootView>
    <PaperProvider>
      <AuthProvider>
        <Stack />
      </AuthProvider>
    </PaperProvider>
  </GestureHandlerRootView>
</SafeAreaProvider>
```

### 2. 각 그룹의 _layout.js에서 SafeAreaView 적용 (권장 방법) ⭐
- 각 그룹의 `_layout.js`에서 `SafeAreaView`를 적용하면 해당 그룹의 모든 화면에 자동으로 적용됩니다
- 개별 화면 파일에서는 SafeAreaView를 사용할 필요가 없습니다

```javascript
// app/(tabs)/_layout.js
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TabLayout() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <Tabs>
        {/* 모든 탭 화면에 자동으로 Safe Area 적용 */}
      </Tabs>
    </SafeAreaView>
  );
}
```

### 3. 개별 화면에서 SafeAreaView 사용 (선택적)
- 특정 화면만 다른 Safe Area 설정이 필요한 경우에만 사용
- 일반적으로는 _layout.js에서 처리하는 것이 더 효율적입니다

## edges 옵션

- `['top']` - 상단만 (노치/상태바 영역)
- `['bottom']` - 하단만 (홈 인디케이터 영역)
- `['top', 'bottom']` - 상하단
- `['top', 'left', 'right']` - 상단과 좌우 (탭 바가 있는 경우)
- `['top', 'bottom', 'left', 'right']` - 모든 방향

## 탭 화면의 경우

탭 네비게이션을 사용하는 경우, 하단 탭 바가 있으므로 `bottom` edge는 제외하는 것이 일반적입니다:

```javascript
<SafeAreaView edges={['top', 'left', 'right']}>
  {/* 내용 */}
</SafeAreaView>
```

## 대안: useSafeAreaInsets 훅

더 세밀한 제어가 필요한 경우:

```javascript
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function MyScreen() {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={{ 
      flex: 1,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    }}>
      {/* 내용 */}
    </View>
  );
}
```

## 탭 바 Safe Area 처리

### iOS 표준

iOS Human Interface Guidelines에 따르면:

1. **탭 바는 홈 인디케이터 위에 배치됩니다** ✅
   - 이것은 정상이며 표준 동작입니다
   - 탭 바가 홈 인디케이터와 겹치는 것은 의도된 디자인입니다

2. **하지만 탭 바의 하단 패딩이 Safe Area를 고려해야 합니다** ✅
   - 홈 인디케이터가 있는 기기에서는 추가 하단 여백이 필요합니다
   - `useSafeAreaInsets()`를 사용하여 동적으로 계산합니다

### 구현 방법

```javascript
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          height: 64 + insets.bottom, // Safe Area 하단 inset 추가
          paddingBottom: Math.max(insets.bottom, 8), // 최소 8px 보장
          paddingTop: 6,
          backgroundColor: '#fff',
        },
      }}
    />
  );
}
```

### 동작 방식

- **일반 기기 (홈 버튼)**: `insets.bottom = 0`, `paddingBottom = 8px`
- **홈 인디케이터 기기 (iPhone X 이상)**: `insets.bottom = 34px`, `paddingBottom = 34px`
- 탭 바 높이도 동적으로 조정되어 콘텐츠가 홈 인디케이터와 겹치지 않습니다

### 참고

- 탭 바 자체는 홈 인디케이터 위에 배치되는 것이 정상입니다
- 중요한 것은 탭 바 내부의 콘텐츠(아이콘, 라벨)가 홈 인디케이터와 겹치지 않도록 하는 것입니다
- 현재 구현은 이를 올바르게 처리합니다

## 적용된 레이아웃

### _layout.js 파일에서 적용 (모든 하위 화면에 자동 적용)
- ✅ `app/(tabs)/_layout.js` - 모든 탭 화면 (index, study, profile)
- ✅ `app/(auth)/_layout.js` - 모든 인증 화면 (login)
- ✅ `app/dashboard/_layout.js` - 모든 대시보드 화면 (overview, alerts)
- ✅ `app/students/_layout.js` - 모든 학생 관리 화면 (roster, support)
- ✅ `app/schedule/_layout.js` - 모든 일정 화면 (calendar, rooms)
- ✅ `app/settings/_layout.js` - 모든 설정 화면 (profile, notifications)
- ✅ `app/board/_layout.js` - 모든 게시판 화면 (information, notice)

### 장점
- 각 화면 파일에서 SafeAreaView를 제거할 수 있어 코드가 더 깔끔해집니다
- 한 곳에서 관리하므로 유지보수가 쉽습니다
- 새로운 화면을 추가해도 자동으로 Safe Area가 적용됩니다

## 참고

- `SafeAreaProvider`는 반드시 최상위에 있어야 합니다
- 각 화면에서 `SafeAreaView`를 사용하면 자동으로 안전 영역이 적용됩니다
- iOS와 Android 모두에서 동일하게 작동합니다

