# React Native 개발 트러블슈팅 가이드

이 문서는 React Native 프로젝트 개발 중 발생한 문제들과 해결 방법을 정리한 가이드입니다. 신입 개발자가 프로젝트에 참여할 때 참고할 수 있도록 작성되었습니다.

## 📋 목차

1. [디버깅](#디버깅)
2. [Drawer (사이드 메뉴)](#drawer-사이드-메뉴)
3. [테이블 컴포넌트](#테이블-컴포넌트)
4. [셀렉트 박스 (드롭다운)](#셀렉트-박스-드롭다운)
5. [FlatList 중첩 스크롤 문제](#flatlist-중첩-스크롤-문제)
6. [메뉴 및 아코디언](#메뉴-및-아코디언)
7. [Global CSS 관리](#global-css-관리)
8. [캐러셀 구현](#캐러셀-구현)
9. [ScrollView/FlatList 중첩 오류](#scrollviewflatlist-중첩-오류)

---

## 디버깅

### 문제 상황

React Native 앱을 개발하면서 스타일이나 레이아웃을 확인하는 것이 어려웠습니다.

### 해결 방법

#### 1. J 버튼으로 컴포넌트 확인

- **사용법**: 앱 실행 중 키보드에서 `J` 키를 누르면 컴포넌트 트리를 확인할 수 있습니다.
- **장점**: 컴포넌트 구조를 시각적으로 확인 가능
- **단점**: 각 요소의 CSS 스타일을 확인하기는 어렵습니다.

#### 2. 개발 메뉴 (m 버튼) + Inspector

- **사용법**: 
  1. 앱 실행 중 키보드에서 `m` 키를 누르거나 디바이스를 흔들어 개발 메뉴를 엽니다.
  2. `Ctrl + M` (Windows) 또는 `Cmd + M` (Mac)을 눌러 Inspector를 엽니다.
- **장점**: 
  - 요소를 선택하여 스타일 속성을 자세히 확인할 수 있습니다.
  - 레이아웃, 색상, 크기 등을 정확히 파악 가능
- **제한사항**: 
  - 모달 창 내부의 요소는 확인이 어려울 수 있습니다.
  - 메인 화면 위주로 동작하는 경우가 많습니다.

### 권장 사항

- **일반적인 스타일 확인**: `m` 버튼 → Inspector 사용
- **컴포넌트 구조 확인**: `J` 버튼 사용
- **모달 내부 디버깅**: 개발자 도구의 로그를 활용하거나, 임시로 모달을 메인 화면에 렌더링하여 확인

---

## Drawer (사이드 메뉴)

### 문제 상황

iOS와 Android에서 공통으로 사용할 수 있는 Drawer 컴포넌트가 필요했습니다.

### 해결 방법

**Modal을 사용하여 Drawer 구현**

- React Native의 `Modal` 컴포넌트를 사용하여 Drawer를 구현했습니다.
- 타입에 따라 좌우 등장 방향을 설정할 수 있습니다.
- 너비를 자유롭게 조정할 수 있습니다.

### 구현 예시

```javascript
import { Modal, Animated, View } from 'react-native';

export default function Drawer({ visible, placement = 'right', drawerWidth = 300 }) {
  return (
    <Modal visible={visible} transparent animationType="none">
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.drawer,
            { width: drawerWidth },
            placement === 'left' ? styles.left : styles.right,
          ]}
        >
          {/* Drawer 내용 */}
        </Animated.View>
      </View>
    </Modal>
  );
}
```

### 주요 특징

- **placement**: `'left'` 또는 `'right'`로 좌우 방향 설정
- **drawerWidth**: Drawer의 너비를 동적으로 조정 가능
- **Animated.View**: `translateX`를 사용하여 슬라이드 애니메이션 구현

### 성능 최적화 팁

- 애뮬레이터에서는 성능이 느릴 수 있습니다. 실제 디바이스에서 테스트하는 것을 권장합니다.
- `translateX` 값이 너무 크면 성능에 영향을 줄 수 있으니, 적절한 범위 내에서 사용하세요.
- 디바이스를 껐다 켜면 성능 문제가 해결되는 경우가 있습니다 (캐시 문제일 수 있음).

---

## 테이블 컴포넌트

### 문제 상황

iOS와 Android에서 공통으로 사용할 수 있는 테이블 컴포넌트가 필요했습니다.

### 해결 방법

**react-native-paper의 DataTable 사용**

- `react-native-paper` 라이브러리의 `DataTable` 컴포넌트를 사용합니다.
- iOS와 Android에서 동일한 UI/UX를 제공합니다.

### 구현 예시

```javascript
import { DataTable } from 'react-native-paper';

export default function MyTable() {
  return (
    <DataTable>
      <DataTable.Header>
        <DataTable.Title>이름</DataTable.Title>
        <DataTable.Title>나이</DataTable.Title>
        <DataTable.Title>직업</DataTable.Title>
      </DataTable.Header>

      <DataTable.Row>
        <DataTable.Cell>홍길동</DataTable.Cell>
        <DataTable.Cell>30</DataTable.Cell>
        <DataTable.Cell>개발자</DataTable.Cell>
      </DataTable.Row>
    </DataTable>
  );
}
```

### 장점

- 플랫폼 간 일관된 디자인
- 정렬, 필터링 등 추가 기능 제공
- 접근성 지원

---

## 셀렉트 박스 (드롭다운)

### 문제 상황

여러 드롭다운 라이브러리를 시도했지만 각각 문제가 있었습니다.

### 시도한 방법들과 문제점

#### 1. @react-native-picker/picker

- **문제**: 앱이 로그 없이 종료되는 현상 발생
- **원인**: 명확하지 않음 (네이티브 모듈 충돌 가능성)
- **결과**: 사용 중단

#### 2. react-native-paper의 Menu

- **문제**: 
  - 깜박이는 버그 발생
  - 때때로 열리지 않는 버그 발생
- **원인**: Portal 렌더링 타이밍 이슈로 추정
- **결과**: 사용 중단

#### 3. Dialog 형태 (권장)

- **해결 방법**: `react-native-paper`의 `Dialog` 컴포넌트를 사용하여 커스텀 셀렉트 박스 구현
- **장점**: 
  - Portal을 사용하여 기준점을 명확히 설정 가능
  - 안정적이고 예측 가능한 동작
  - 커스터마이징이 용이

### 구현 예시

```javascript
import { Dialog, Portal, List } from 'react-native-paper';

export default function CustomSelect({ visible, options, onSelect, onDismiss }) {
  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onDismiss}>
        <Dialog.Content>
          {options.map((option) => (
            <List.Item
              key={option.value}
              title={option.label}
              onPress={() => {
                onSelect(option.value);
                onDismiss();
              }}
            />
          ))}
        </Dialog.Content>
      </Dialog>
    </Portal>
  );
}
```

### Portal 사용 시 주의사항

- Drawer 내부에서 Portal을 사용할 경우, Drawer 컴포넌트 내부에 `Portal.Host`를 추가해야 합니다.
- 이렇게 하면 Portal이 Drawer 위에 올바르게 렌더링됩니다.

---

## FlatList 중첩 스크롤 문제

### 문제 상황

같은 방향으로 중첩된 FlatList나 ScrollView를 사용할 때 스크롤이 제대로 동작하지 않았습니다.

### 해결 방법

**react-native-gesture-handler의 FlatList 사용**

- `react-native`의 기본 `FlatList` 대신 `react-native-gesture-handler`에서 제공하는 `FlatList`를 사용합니다.

### 구현 예시

```javascript
// ❌ 잘못된 방법
import { FlatList } from 'react-native';

// ✅ 올바른 방법
import { FlatList } from 'react-native-gesture-handler';

export default function NestedList() {
  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      nestedScrollEnabled={true}  // 중첩 스크롤 활성화
    />
  );
}
```

### 왜 이 방법이 필요한가?

- `react-native-gesture-handler`의 `FlatList`는 제스처 처리가 더 정교하게 구현되어 있습니다.
- 중첩된 스크롤 뷰 간의 터치 이벤트 충돌을 더 잘 처리합니다.
- iOS와 Android에서 일관된 동작을 보장합니다.

### 추가 설정

- `nestedScrollEnabled={true}` 속성을 반드시 추가해야 합니다.
- 부모 ScrollView에도 `nestedScrollEnabled={true}`를 설정하는 것을 권장합니다.

---

## 메뉴 및 아코디언

### Drawer 내부 메뉴

Drawer 내부에 아코디언 형태의 메뉴를 구현해야 했습니다.

### 시도한 방법

#### 1. @gorhom/animated-accordion

- **문제**: 설치가 되지 않음
- **원인**: 패키지 의존성 문제 또는 호환성 이슈로 추정

#### 2. 직접 구현 (최종 선택)

- **해결 방법**: `react-native-reanimated`를 사용하여 아코디언을 직접 구현
- **장점**: 
  - 완전한 커스터마이징 가능
  - 프로젝트 요구사항에 맞게 최적화 가능

### 구현 핵심 개념

#### LinearTransition.springify() 사용

```javascript
import Animated, { LinearTransition } from 'react-native-reanimated';

// Animated.View에 layout 속성을 추가하면 자동으로 애니메이션 적용
<Animated.View layout={LinearTransition.springify()}>
  {/* 내용 */}
</Animated.View>
```

**동작 원리**:
- `layout` prop을 추가하면 자동으로 레이아웃 변화를 감지합니다.
- `springify()`를 사용하면 스프링 애니메이션 효과가 적용됩니다.
- 자식 요소의 높이 변화에 따라 자연스럽게 애니메이션이 실행됩니다.

### 환경 설정 주의사항

- `react-native-reanimated`는 올바른 설정이 필요합니다.
- `babel.config.js`에 플러그인이 포함되어 있어야 합니다.
- `index.js`에서 `react-native-reanimated`를 import해야 합니다.

### 구현 예시

```javascript
import Animated, { LinearTransition } from 'react-native-reanimated';

const layoutAnimation = LinearTransition.springify()
  .damping(22)      // 감쇠 계수
  .stiffness(160)   // 강성
  .mass(0.6);       // 질량

export default function Accordion({ sections }) {
  return (
    <Animated.View layout={layoutAnimation}>
      {sections.map((section) => (
        <AccordionSection key={section.key} section={section} />
      ))}
    </Animated.View>
  );
}
```

### 성능 최적화 팁

- `damping`, `stiffness`, `mass` 값을 조정하여 애니메이션 속도와 느낌을 조절할 수 있습니다.
- 너무 많은 섹션을 동시에 애니메이션하면 성능에 영향을 줄 수 있으니 주의하세요.

---

## Global CSS 관리

### 문제 상황

프로젝트 전체에서 공통으로 사용할 스타일을 어떻게 관리할지 고민이었습니다.

### 시도한 방법

#### 1. 하나의 JS 파일에 모아두기

- `src/styles/globalStyles.js` 파일에 공통 스타일을 정의했습니다.
- 색상 팔레트, 공통 스타일 등을 한 곳에서 관리합니다.

### 현재 구조

```javascript
// src/styles/globalStyles.js
import { StyleSheet } from 'react-native';

export const palette = {
  background: '#f9fafb',
  surface: '#ffffff',
  primary: '#2563eb',
  // ...
};

export const globalStyles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: palette.background,
  },
  // ...
});
```

### 권장 접근 방법

#### 방법 1: 컴포넌트별 스타일 관리 (권장)

- 각 컴포넌트 하단에 해당 컴포넌트의 스타일을 정의합니다.
- 공통 스타일은 `globalStyles.js`에서 import하여 사용합니다.
- 컴포넌트별로 약간의 수정이 필요하면 인라인 스타일 또는 컴포넌트 하단의 스타일에서 오버라이드합니다.

```javascript
import { globalStyles, palette } from '../styles/globalStyles';

export default function MyComponent() {
  return (
    <View style={[globalStyles.screenContainer, styles.customContainer]}>
      {/* 내용 */}
    </View>
  );
}

const styles = StyleSheet.create({
  customContainer: {
    padding: 16,
  },
});
```

#### 방법 2: 페이지별 스타일 관리

- 특정 페이지에서만 사용하는 스타일은 해당 페이지 하단에 정의합니다.
- 재사용되는 스타일은 컴포넌트와 함께 두거나 `globalStyles.js`에 추가합니다.

### 왜 이 방법을 선택했는가?

- **Ant Design 같은 라이브러리 사용 시**: 라이브러리의 스타일 시스템을 따릅니다.
- **컴포넌트화된 구조**: 각 컴포넌트가 독립적으로 스타일을 관리하므로 유지보수가 쉽습니다.
- **유연성**: 필요에 따라 인라인 스타일이나 페이지별 스타일을 쉽게 추가할 수 있습니다.

### 주의사항

- `globalStyles.js`에 모든 스타일을 넣으면 파일이 비대해지고 관리가 어려워집니다.
- 컴포넌트별로 구분하는 것도 좋지만, 너무 세분화하면 오히려 복잡해질 수 있습니다.
- 균형을 맞추는 것이 중요합니다.

---

## 캐러셀 구현

### 문제 상황

홈 화면의 "바로가기" 섹션에 캐러셀을 구현해야 했습니다.

### 선택한 방법

**Animated.FlatList로 커스텀 구현**

### 왜 이 방법을 선택했는가?

1. **플랫폼 호환성**
   - FlatList는 iOS와 Android에서 동일하게 동작하는 표준 리스트 컴포넌트입니다.
   - `Animated` 래퍼를 씌워도 성능과 호환성이 유지됩니다.

2. **기본 기능 제공**
   - `snapToOffsets`, `snapToAlignment` 같은 스크롤 스냅 옵션이 기본 제공됩니다.
   - 별도 라이브러리 없이도 페이지 단위 캐러셀을 구현할 수 있습니다.
   - 두 플랫폼에서 같은 UX를 비교적 쉽게 맞출 수 있습니다.

### 구현 예시

```javascript
import { Animated, FlatList } from 'react-native';

export default function Carousel({ items }) {
  const scrollX = useRef(new Animated.Value(0)).current;
  const { width } = useWindowDimensions();

  // 페이지별 offset 계산
  const itemWidth = (width - padding * 2) / itemsPerScreen;
  const pageOffsets = Array.from({ length: pageCount }).map((_, index) => 
    itemWidth * index
  );

  return (
    <Animated.FlatList
      data={items}
      horizontal
      showsHorizontalScrollIndicator={false}
      nestedScrollEnabled
      snapToOffsets={pageOffsets}
      snapToAlignment="start"
      decelerationRate="fast"
      onScroll={Animated.event(
        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
        { useNativeDriver: false }
      )}
      renderItem={renderItem}
    />
  );
}
```

### 대안: react-native-reanimated-carousel

**언제 사용하면 좋은가?**

- Reanimated 2를 이미 사용하고 있는 경우
- 중첩 애니메이션이나 복잡한 모션이 필요한 경우
- autoplay 기능이 필요한 경우
- 가로/세로 캐러셀을 쉽게 전환해야 하는 경우

**단점**

- 기본적인 캐러셀 이상의 기능이 필요하지 않으면 오버킬일 수 있습니다.
- 추가 의존성이 생깁니다.

### 권장 사항

- **간단한 캐러셀**: `Animated.FlatList`로 직접 구현
- **복잡한 애니메이션이나 autoplay 필요**: `react-native-reanimated-carousel` 고려

---

## ScrollView/FlatList 중첩 오류

### 문제 상황

ScrollView 또는 FlatList로 감싸고 있는 컴포넌트 내부에 또 다른 FlatList나 ScrollView가 있을 때 오류가 발생했습니다.

### 오류 메시지 예시

```
VirtualizedLists should never be nested inside plain ScrollViews with the same orientation
```

### 원인

- 같은 방향(세로 또는 가로)으로 중첩된 스크롤 뷰는 React Native에서 권장하지 않습니다.
- 성능 문제와 터치 이벤트 충돌이 발생할 수 있습니다.

### 해결 방법

#### 방법 1: nestedScrollEnabled 사용

```javascript
// 부모 ScrollView
<ScrollView nestedScrollEnabled={true}>
  {/* 자식 FlatList */}
  <FlatList
    data={data}
    renderItem={renderItem}
    nestedScrollEnabled={true}  // 필수!
    scrollEnabled={true}        // 스크롤 활성화
  />
</ScrollView>
```

**주의사항**:
- 부모와 자식 모두에 `nestedScrollEnabled={true}`를 설정해야 합니다.
- 자식 FlatList의 높이를 명시적으로 지정해야 할 수 있습니다.

#### 방법 2: FlatList의 ListHeaderComponent/ListFooterComponent 사용

부모가 ScrollView인 경우, FlatList의 헤더/푸터로 변환하는 방법입니다.

```javascript
// ❌ 잘못된 방법
<ScrollView>
  <Header />
  <FlatList data={items} />
  <Footer />
</ScrollView>

// ✅ 올바른 방법
<FlatList
  data={items}
  ListHeaderComponent={<Header />}
  ListFooterComponent={<Footer />}
  renderItem={renderItem}
/>
```

#### 방법 3: react-native-gesture-handler의 FlatList 사용

```javascript
import { FlatList } from 'react-native-gesture-handler';

// 부모 ScrollView 내부
<FlatList
  data={data}
  renderItem={renderItem}
  nestedScrollEnabled={true}
/>
```

### 권장 해결 순서

1. **가능하면 구조 변경**: ScrollView를 FlatList로 통합
2. **nestedScrollEnabled 사용**: 구조 변경이 어려운 경우
3. **react-native-gesture-handler 사용**: 위 방법으로 해결되지 않는 경우

### 성능 고려사항

- 중첩 스크롤은 성능에 영향을 줄 수 있습니다.
- 가능하면 단일 스크롤 뷰로 구조를 단순화하는 것이 좋습니다.
- 자식 FlatList의 `initialNumToRender`와 `windowSize`를 조정하여 성능을 최적화할 수 있습니다.

---

## 추가 팁

### 일반적인 디버깅 순서

1. **에러 메시지 확인**: 정확한 에러 메시지를 읽고 이해하기
2. **공식 문서 확인**: React Native 공식 문서에서 해결 방법 찾기
3. **커뮤니티 검색**: GitHub Issues, Stack Overflow 검색
4. **최소 재현 예제 만들기**: 문제를 격리하여 원인 파악
5. **로그 추가**: `console.log`로 상태와 값 확인

### 성능 최적화 체크리스트

- [ ] 불필요한 리렌더링 방지 (`React.memo`, `useMemo`, `useCallback` 사용)
- [ ] FlatList의 `keyExtractor` 올바르게 설정
- [ ] 이미지 최적화 (`resizeMode`, 캐싱)
- [ ] 애니메이션은 `useNativeDriver: true` 사용 (가능한 경우)
- [ ] 중첩 스크롤 최소화

### 유용한 도구

- **React Native Debugger**: 크롬 개발자 도구와 유사한 디버깅 환경
- **Flipper**: Facebook의 개발 도구 (네트워크, 로그, 레이아웃 확인)
- **React DevTools**: 컴포넌트 트리와 props 확인

---

## 마무리

이 가이드는 프로젝트 진행 중 발견한 문제들과 해결 방법을 정리한 것입니다. 새로운 문제가 발생하면 이 문서에 추가하여 팀 전체가 참고할 수 있도록 하세요.

**핵심 요약**:
- 디버깅: 개발 메뉴(`m`) + Inspector 활용
- Drawer: Modal로 구현, Portal.Host 주의
- 테이블: react-native-paper DataTable 사용
- 셀렉트 박스: Dialog + Portal 조합 권장
- 중첩 스크롤: `nestedScrollEnabled` 또는 구조 변경
- 아코디언: react-native-reanimated로 직접 구현
- 캐러셀: Animated.FlatList로 커스텀 구현

추가 질문이나 개선 사항이 있으면 언제든지 문의하세요!

