# QuickLinkGrid 컴포넌트 가이드

## 개요

`QuickLinkGrid`는 홈 화면에서 사용하는 퀵 링크 그리드 컴포넌트입니다. 가로 3등분, 세로 4등분의 그리드 레이아웃으로 최대 12개의 바로가기 아이템을 표시합니다.

## 주요 기능

- ✅ **3열 그리드 레이아웃**: 가로 3등분으로 아이템 배치
- ✅ **정사각형 아이템**: 각 아이템은 정사각형 형태로 일관된 디자인 제공
- ✅ **12px 간격**: 아이템 간 일정한 간격(12px) 유지
- ✅ **아이콘 + 텍스트**: 각 아이템은 아이콘과 제목 텍스트로 구성
- ✅ **터치 인터랙션**: 터치 시 외부 링크 또는 내부 화면으로 이동
- ✅ **반응형 디자인**: 화면 크기에 따라 자동으로 아이템 크기 조정

## 파일 위치

```
src/components/QuickLinkGrid.js
```

## 사용 방법

### 기본 사용법

```javascript
import QuickLinkGrid from '@components/QuickLinkGrid';
import { QUICK_LINK_ITEMS } from '@data/quickLinkItems';
import { useQuickLinkActions } from '@hooks/useQuickLinkActions';

function HomeScreen() {
  const { handleQuickLinkPress } = useQuickLinkActions({
    onError: (message) => console.error(message),
  });

  return (
    <View>
      <QuickLinkGrid 
        items={QUICK_LINK_ITEMS.slice(0, 12)} 
        onPressItem={handleQuickLinkPress} 
      />
    </View>
  );
}
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `Array` | - | 표시할 아이템 배열 |
| `onPressItem` | `Function` | - | 아이템 클릭 시 실행할 콜백 함수 |
| `columns` | `number` | `3` | 한 줄에 표시할 아이템 개수 (열 수) |
| `gap` | `number` | `12` | 아이템 사이의 간격 (px) |

### QuickLinkItem 데이터 구조

```typescript
interface QuickLinkItem {
  id: string;           // 고유 식별자
  title: string;        // 아이템 제목
  subtitle?: string;    // 부제목 (선택사항, 현재 그리드에서는 미사용)
  icon: string;         // 아이콘 이미지 URL 또는 로컬 리소스
  url?: string;         // 외부 링크 (선택사항)
  screen?: string;      // 내부 화면 경로 (선택사항)
}
```

## 구현 세부사항 (Implementation Details)

### 1. 반응형 레이아웃 계산 (Responsive Layout)

React Native에는 CSS의 `calc()` 함수가 없기 때문에, 자바스크립트로 직접 아이템의 너비를 계산해야 합니다.

**공식 (Formula):**
```javascript
// 전체 너비에서 '간격들의 총합'을 빼고 '열 개수'로 나눕니다.
const itemWidth = (containerWidth - gap * (columns - 1)) / columns;
```

- **`containerWidth`**: 그리드 전체의 너비 (실시간 측정)
- **`gap`**: 아이템 사이의 간격 (12px)
- **`columns`**: 한 줄에 보여줄 개수 (3개)

### 2. 간격 처리 (Gap)

과거에는 마진(margin)을 사용하여 간격을 띄우고, 가장자리 마진을 없애기 위해 복잡한 계산을 했지만, 이제는 **`gap`** 속성 하나로 해결합니다.

```javascript
// 스타일 배열을 사용하여 동적으로 gap을 적용합니다.
<View style={[styles.grid, { gap }]} ... >
```

#### 💡 신입 개발자를 위한 팁: `style={[A, B]}`가 뭔가요?
React Native에서는 스타일을 **배열(`[]`)**로 전달할 수 있습니다.
- **원리**: 배열의 뒤쪽에 있는 스타일이 앞쪽 스타일을 덮어씁니다 (Override).
- **용도**: `styles.grid`라는 고정된 스타일 위에, `{ gap }`이라는 변수 값을 **동적으로 합칠 때** 사용합니다. 이렇게 하면 화면 크기나 설정에 따라 간격을 자유자재로 바꿀 수 있습니다.

### 3. 스타일링 (Styling)

- **배경색**: 흰색 (`#ffffff`)
- **모서리**: 16px 둥근 모서리 (`borderRadius`)
- **그림자**: iOS/Android 호환 그림자 효과 (`shadow...`, `elevation`)
- **아이콘**: 48x48px, `expo-image` 사용
- **텍스트**: 14px, 중앙 정렬, 최대 2줄 (`numberOfLines={2}`)

### 4. 성능 최적화 및 렌더링 원리 (Rendering)

#### `onLayout`을 사용하는 이유
CSS의 `%` 단위와 달리, React Native에서 정확한 픽셀 계산이 필요할 때는 **"일단 그리고(Render) -> 잰다(Measure)"**는 과정이 필요합니다.

1. **첫 렌더링**: `containerWidth`가 0이므로 아무것도 그리지 않습니다 (또는 빈 뷰).
2. **`onLayout` 발생**: 화면에 뷰가 잡히자마자 "내 너비는 360px이야!"라고 알려줍니다.
3. **재렌더링 (Re-render)**: 너비를 알았으니 `itemWidth`를 정확히 계산해서 아이템들을 그립니다.

```javascript
const handleLayout = (event) => {
  // event.nativeEvent.layout에서 { x, y, width, height }를 가져옵니다.
  const { width } = event.nativeEvent.layout;
  setContainerWidth(width); // 상태를 업데이트하여 리렌더링을 유발합니다.
};
```

- **`expo-image`**: 고성능 이미지 컴포넌트를 사용하여 아이콘 로딩 속도를 최적화했습니다.

## 설계 원칙

### 1. 단일 책임 원칙 (SRP)

컴포넌트는 **UI 렌더링만** 담당하며, 네비게이션 로직은 상위 컴포넌트나 훅에서 처리합니다.

```javascript
// ✅ 좋은 예: UI만 담당
<QuickLinkGrid 
  items={items} 
  onPressItem={handleQuickLinkPress}  // 상위에서 로직 처리
/>

// ❌ 나쁜 예: 컴포넌트 내부에서 네비게이션 처리
// 컴포넌트 내부에서 router.push() 등을 직접 호출하지 않음
```

### 2. 재사용성

다양한 데이터 소스와 액션 핸들러를 받아 유연하게 사용할 수 있습니다:

```javascript
// 다양한 데이터 소스 사용 가능
<QuickLinkGrid items={apiData} onPressItem={handleApiAction} />
<QuickLinkGrid items={localData} onPressItem={handleLocalAction} />
```

### 3. 반응형 디자인

화면 크기에 따라 자동으로 아이템 크기가 조정되어 다양한 디바이스에서 일관된 경험을 제공합니다.

## 관련 컴포넌트 및 훅

### QuickLinkCarousel

같은 데이터를 사용하는 캐러셀 형태의 컴포넌트입니다. 그리드와 캐러셀 중 선택하여 사용할 수 있습니다.

```javascript
// 그리드 형태
<QuickLinkGrid items={QUICK_LINK_ITEMS} onPressItem={handleQuickLinkPress} />

// 캐러셀 형태
<QuickLinkCarousel items={QUICK_LINK_ITEMS} onPressItem={handleQuickLinkPress} />
```

### useQuickLinkActions

퀵 링크 아이템의 액션을 처리하는 커스텀 훅입니다. 외부 링크 열기, 내부 화면 이동 등을 담당합니다.

```javascript
const { handleQuickLinkPress } = useQuickLinkActions({
  onError: (message) => showToast(message),
});
```

## 데이터 소스

아이템 데이터는 `src/data/quickLinkItems.js`에서 관리됩니다:

```javascript
import { QUICK_LINK_ITEMS } from '@data/quickLinkItems';

// 최대 12개 아이템 표시
<QuickLinkGrid items={QUICK_LINK_ITEMS.slice(0, 12)} />
```

## 커스터마이징

### 아이템 개수 변경

현재는 3열 그리드로 설계되어 있지만, `columns` 상수를 변경하여 열 수를 조정할 수 있습니다:

```javascript
// 4열 그리드로 변경
const columns = 4;
```

### 간격 조정

`itemSpacing` 상수를 변경하여 아이템 간격을 조정할 수 있습니다:

```javascript
// 간격을 16px로 변경
const itemSpacing = 16;
```

### 스타일 커스터마이징

`StyleSheet.create`의 스타일 객체를 수정하여 디자인을 커스터마이징할 수 있습니다:

```javascript
const styles = StyleSheet.create({
  gridItem: {
    backgroundColor: '#f5f5f5',  // 배경색 변경
    borderRadius: 16,             // 모서리 둥글기 변경
    // ...
  },
});
```

## 주의사항

1. **아이템 개수**: 그리드는 최대 12개 아이템을 권장하지만, 더 많은 아이템도 표시 가능합니다. 다만 레이아웃이 깨질 수 있으므로 주의가 필요합니다.

2. **이미지 로딩**: 아이콘은 네트워크 이미지 URL을 사용하므로, 오프라인 환경에서는 대체 이미지나 로컬 리소스를 사용하는 것을 권장합니다.

3. **텍스트 길이**: 제목 텍스트가 너무 길 경우 `numberOfLines={2}`로 인해 잘릴 수 있습니다. 적절한 길이의 제목을 사용하는 것을 권장합니다.

## 예제 코드

### 완전한 예제

```javascript
import React from 'react';
import { View, StyleSheet } from 'react-native';
import QuickLinkGrid from '@components/QuickLinkGrid';
import { QUICK_LINK_ITEMS } from '@data/quickLinkItems';
import { useQuickLinkActions } from '@hooks/useQuickLinkActions';

export default function HomeScreen() {
  const { handleQuickLinkPress } = useQuickLinkActions({
    onError: (message) => {
      // 에러 처리 로직
      console.error(message);
    },
  });

  return (
    <View style={styles.container}>
      <QuickLinkGrid 
        items={QUICK_LINK_ITEMS.slice(0, 12)} 
        onPressItem={handleQuickLinkPress} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f0f0f0',
  },
});
```

## 업데이트 이력

- **2024-01-XX**: 초기 구현
  - 3열 그리드 레이아웃 구현
  - 정사각형 아이템 디자인
  - 12px 간격 적용
  - 반응형 디자인 적용

## 참고 자료

- [React Native Flexbox 가이드](https://reactnative.dev/docs/flexbox)
- [Expo Image 문서](https://docs.expo.dev/versions/latest/sdk/image/)
- [QuickLinkCarousel 컴포넌트](./QUICK_LINK_CAROUSEL.md) (작성 예정)

