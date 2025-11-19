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

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `items` | `Array<QuickLinkItem>` | ✅ | 표시할 아이템 배열 (최대 12개 권장) |
| `onPressItem` | `Function` | ✅ | 아이템 클릭 시 실행할 콜백 함수 |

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

## 구현 세부사항

### 레이아웃 계산

컴포넌트는 화면 너비를 기반으로 각 아이템의 크기를 자동 계산합니다:

```javascript
// 그리드 레이아웃 상수
const horizontalPadding = 24;  // 좌우 패딩
const itemSpacing = 12;         // 아이템 간격
const columns = 3;              // 열 수

// 아이템 너비 계산
const itemWidth = (width - horizontalPadding * 2 - itemSpacing * (columns - 1)) / columns;
const itemHeight = itemWidth;   // 정사각형 유지
```

### 스타일링

- **배경색**: 흰색 (`#ffffff`)
- **모서리**: 12px 둥근 모서리
- **그림자**: iOS/Android 호환 그림자 효과
- **아이콘 크기**: 48x48px
- **텍스트**: 13px, 중앙 정렬, 최대 2줄

### 성능 최적화

- `useWindowDimensions` 훅을 사용하여 화면 크기 변경에 반응
- `expo-image`의 `Image` 컴포넌트 사용으로 이미지 최적화
- `numberOfLines={2}`로 텍스트 오버플로우 방지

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

