# KeyboardAvoidingView 가이드

이 문서는 React Native의 KeyboardAvoidingView 컴포넌트 사용법을 신입 개발자도 이해할 수 있도록 상세하게 설명합니다.

## 📋 목차

1. [컴포넌트 개요](#컴포넌트-개요)
2. [문제 상황](#문제-상황)
3. [기본 사용법](#기본-사용법)
4. [iOS vs Android 차이점](#ios-vs-android-차이점)
5. [실제 적용 예시](#실제-적용-예시)
6. [keyboardVerticalOffset 조절 방법](#keyboardverticaloffset-조절-방법)
7. [주요 속성 설명](#주요-속성-설명)
8. [주의사항 및 트러블슈팅](#주의사항-및-트러블슈팅)

---

## 컴포넌트 개요

**KeyboardAvoidingView**는 키보드가 열릴 때 화면 내용이 키보드에 가려지지 않도록 자동으로 화면을 조정해주는 React Native 컴포넌트입니다.

### 왜 필요한가?

- 모바일 앱에서 사용자가 TextInput에 입력할 때 키보드가 화면을 가리는 문제가 발생
- 특히 화면 하단에 있는 입력 필드는 키보드에 완전히 가려져서 사용자가 입력 내용을 볼 수 없음
- KeyboardAvoidingView를 사용하면 키보드가 열릴 때 자동으로 화면을 위로 올려서 입력 필드가 보이도록 함

### 핵심 개념

```
┌─────────────────────┐
│   화면 내용         │
│                     │
│   TextInput  ←─────┐│
│   검색 결과 1      ││ 키보드에 가려짐!
│   검색 결과 2      ││
│   검색 결과 3      ││
└─────────────────────┘│
         ┌─────────────┘
         ▼
  ┌─────────────┐
  │   키보드    │
  └─────────────┘

KeyboardAvoidingView 적용 후:

┌─────────────────────┐
│   TextInput  ←──────┤ 키보드 위로 올라옴!
│   검색 결과 1       │
│   검색 결과 2       │
│   검색 결과 3       │
└─────────────────────┘
  ┌─────────────┐
  │   키보드    │
  └─────────────┘
```

---

## 문제 상황

### 문제 1: Search 컴포넌트만 감싸는 경우

❌ **잘못된 예시**

```jsx
// Search 컴포넌트 내부
<KeyboardAvoidingView>
  <View>
    <TextInput />
  </View>
</KeyboardAvoidingView>

// 상위 컴포넌트
<View>
  <Search />
  <FlatList data={results} />  {/* 키보드에 가려짐! */}
</View>
```

**문제점**: Search 박스는 조정되지만, 그 아래에 있는 검색 결과 리스트가 여전히 키보드에 가려집니다.

### 문제 2: 검색 결과까지 포함하지 않는 경우

❌ **잘못된 예시**

```jsx
<View>
  <Search />
  <View>
    <FlatList data={results} />  {/* 키보드에 가려짐! */}
  </View>
</View>
```

**문제점**: KeyboardAvoidingView가 없어서 키보드가 화면을 가립니다.

---

## 기본 사용법

### 올바른 사용 방법

✅ **올바른 예시**

```jsx
import { KeyboardAvoidingView, Platform } from 'react-native';

<KeyboardAvoidingView
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  style={{ flex: 1 }}
  keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
>
  <View style={{ flex: 1 }}>
    <Search />
    <FlatList data={results} />
  </View>
</KeyboardAvoidingView>
```

**핵심 포인트**: 
- **Search와 검색 결과를 모두 포함**하도록 상위에서 감싸야 합니다
- 재사용 가능한 컴포넌트(Search) 내부가 아닌, **사용하는 화면에서** 적용합니다

---

## iOS vs Android 차이점

### Platform별 동작 방식

| 플랫폼 | behavior 권장값 | 동작 방식 |
|--------|----------------|----------|
| **iOS** | `'padding'` | 키보드 높이만큼 하단 패딩을 추가 |
| **Android** | `'height'` | 키보드 높이만큼 컨테이너 높이를 조정 |

### 설정 이유

```jsx
behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
```

- **iOS**: `padding`이 더 자연스럽고 안정적으로 동작
- **Android**: `height`가 더 정확하게 조정됨 (다만 `app.json`의 `softwareKeyboardLayoutMode` 설정도 함께 확인)

### app.json 설정

Android에서 더 나은 동작을 위해 `app.json`에 설정 추가:

```json
{
  "expo": {
    "android": {
      "softwareKeyboardLayoutMode": "pan"
    }
  }
}
```

- `"pan"`: 키보드가 열릴 때 화면을 위로 밀어올림 (권장)
- `"resize"`: 키보드가 열릴 때 화면 크기 조정

---

## 실제 적용 예시

### 예시 1: NoticeMessageScreen

**파일 위치**: `src/screens/notifications/NoticeMessageScreen.js`

```jsx
import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import Search, { DEFAULT_SEARCH_CATEGORIES } from '../../components/Search';

export default function NoticeMessageScreen() {
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = useCallback(({ category, keyword }) => {
    // 검색 로직
    setIsSearching(true);
    // ... 검색 처리
    setIsSearching(false);
  }, []);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={globalStyles.screenContainer}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <View style={globalStyles.screenContainer}>
        {/* Search 컴포넌트 */}
        <Search
          categories={categories}
          defaultCategoryValue="all"
          loading={isSearching}
          onSubmit={handleSearch}
        />

        {/* 검색 결과 */}
        <View style={styles.searchResultsSection}>
          {isSearching ? (
            <ActivityIndicator />
          ) : (
            <FlatList
              data={results}
              keyExtractor={(item) => item.id}
              renderItem={renderResultItem}
              keyboardShouldPersistTaps="handled"
            />
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
```

### 예시 2: 여러 화면에 적용

다음 화면들에도 동일하게 적용되어 있습니다:

- `src/screens/notifications/NoticeMessageScreen.js`
- `src/screens/notifications/NotificationMessageScreen.js`
- `src/screens/notifications/SendMessageScreen.js`

### FlatList에 추가 설정

검색 결과가 FlatList인 경우, 다음 속성을 추가하세요:

```jsx
<FlatList
  data={results}
  keyboardShouldPersistTaps="handled"  // ← 중요!
  // ...
/>
```

**설명**: `keyboardShouldPersistTaps="handled"`는 키보드가 열린 상태에서도 리스트 항목을 탭할 수 있도록 합니다.

---

## keyboardVerticalOffset 조절 방법

### 기본 개념

`keyboardVerticalOffset`은 키보드가 열릴 때 **추가로 얼마나 올릴지**를 조절하는 속성입니다.

### ⚠️ 중요한 질문: 사용자마다 키보드 높이가 다른데 값을 달리 설정해야 하나?

**답변: 아니요, 필요 없습니다!**

#### 왜 필요 없는가?

1. **KeyboardAvoidingView는 키보드 높이를 자동으로 감지합니다**
   - 시스템이 키보드 높이를 자동으로 계산해서 전달
   - 사용자가 어떤 키보드 앱을 사용하든 (한글, 영어, 이모지 등) 자동으로 처리
   - 디바이스 화면 크기에 따라 키보드 높이가 달라도 자동으로 조정

2. **keyboardVerticalOffset은 고정된 오프셋입니다**
   - 키보드 높이에 더해지는 **추가 여백**
   - 키보드 높이 자체가 아니라, 추가로 올릴 여유 공간

3. **예시**

```jsx
// 키보드 높이가 300px인 경우
// KeyboardAvoidingView가 자동으로 300px 올림

// keyboardVerticalOffset={20}인 경우
// 추가로 20px 더 올려서 총 320px 올림

// 키보드 높이가 350px인 경우 (다른 디바이스)
// KeyboardAvoidingView가 자동으로 350px 올림
// keyboardVerticalOffset={20}은 그대로 적용되어 총 370px 올림
```

#### 키보드 높이가 다른 경우

| 상황 | 키보드 높이 | KeyboardAvoidingView 조정 | keyboardVerticalOffset |
|------|------------|-------------------------|----------------------|
| iPhone SE (작은 화면) | ~200px | 자동으로 200px 올림 | +20px 추가 |
| iPhone Pro Max (큰 화면) | ~350px | 자동으로 350px 올림 | +20px 추가 |
| Android 작은 화면 | ~250px | 자동으로 250px 올림 | +20px 추가 |
| Android 큰 화면 | ~400px | 자동으로 400px 올림 | +20px 추가 |
| 한글 키보드 | 높이 다름 | 자동으로 감지하여 조정 | +20px 추가 |
| 영어 키보드 | 높이 다름 | 자동으로 감지하여 조정 | +20px 추가 |

**결론**: 사용자마다 키보드 높이가 달라도 `keyboardVerticalOffset` 값을 변경할 필요가 없습니다. 시스템이 자동으로 키보드 높이를 감지하고 조정합니다.

### 현재 설정

```jsx
keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
```

- **iOS**: `0` (기본값, 헤더/탭바가 있다면 그 높이만큼 음수로 설정)
- **Android**: `20` (20px 추가로 올림)

### 값 조절하기

#### 더 많이 올리기

```jsx
// Android를 40px까지 올리기
keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 40}

// iOS도 올리기 (음수 값 사용)
keyboardVerticalOffset={Platform.OS === 'ios' ? -50 : 40}
```

#### 덜 올리기

```jsx
// Android를 10px만 올리기
keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 10}

// iOS를 0으로, Android를 0으로 (최소한의 조정)
keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
```

### 일반적인 값 범위

- **iOS**: `-100` ~ `0` (대부분 `0` 또는 `-50` 정도)
- **Android**: `0` ~ `50` (대부분 `20` ~ `30` 정도)

### 헤더/탭바가 있는 경우

화면 상단에 헤더나 탭바가 있다면, 그 높이만큼 offset을 조정합니다:

```jsx
// 헤더 높이가 60px인 경우
keyboardVerticalOffset={Platform.OS === 'ios' ? -60 : 20}

// 탭바가 있는 경우
keyboardVerticalOffset={Platform.OS === 'ios' ? -80 : 20}
```

---

## 주요 속성 설명

### behavior

**타입**: `'padding' | 'height' | 'position'`

**설명**: 키보드에 대한 반응 방식

| 값 | 동작 방식 | 권장 플랫폼 |
|----|----------|------------|
| `'padding'` | 키보드 높이만큼 하단 패딩 추가 | iOS |
| `'height'` | 키보드 높이만큼 컨테이너 높이 조정 | Android |
| `'position'` | 컴포넌트 위치를 조정 | 거의 사용 안 함 |

**권장 설정**:

```jsx
behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
```

### keyboardVerticalOffset

**타입**: `number`

**설명**: 키보드가 열릴 때 추가로 올릴 픽셀 수

- **양수**: 더 많이 올림
- **음수**: 덜 올림 (또는 내림)
- **0**: 기본 조정만

**권장 설정**:

```jsx
keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
```

### style

**타입**: `ViewStyle`

**설명**: KeyboardAvoidingView의 스타일

**주의**: `flex: 1`을 포함해야 제대로 동작합니다.

```jsx
style={globalStyles.screenContainer}  // flex: 1 포함
// 또는
style={{ flex: 1 }}
```

---

## 주의사항 및 트러블슈팅

### 주의사항 1: 중첩 사용 금지

❌ **잘못된 예시**

```jsx
<KeyboardAvoidingView>
  <KeyboardAvoidingView>  {/* 중첩 사용 금지! */}
    <TextInput />
  </KeyboardAvoidingView>
</KeyboardAvoidingView>
```

**문제점**: 중첩 사용 시 예상치 못한 동작 발생

**해결책**: 하나의 KeyboardAvoidingView만 사용

### 주의사항 2: ScrollView와 함께 사용

KeyboardAvoidingView 안에 ScrollView나 FlatList를 사용할 때:

```jsx
<KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
  <ScrollView 
    keyboardShouldPersistTaps="handled"  // ← 필수!
    contentContainerStyle={{ flexGrow: 1 }}
  >
    {/* 내용 */}
  </ScrollView>
</KeyboardAvoidingView>
```

**핵심**: `keyboardShouldPersistTaps="handled"` 추가

### 주의사항 3: Search 컴포넌트 내부에 적용하지 않기

❌ **잘못된 예시**

```jsx
// Search.js 내부
<KeyboardAvoidingView>
  <TextInput />
</KeyboardAvoidingView>
```

**문제점**: 
- Search는 재사용 가능한 컴포넌트
- 검색 결과가 Search 외부에 있어서 키보드에 가려짐

✅ **올바른 예시**

```jsx
// Search.js 내부 (KeyboardAvoidingView 없음)
<View>
  <TextInput />
</View>

// 사용하는 화면에서
<KeyboardAvoidingView>
  <Search />
  <FlatList data={results} />  {/* 검색 결과까지 포함 */}
</KeyboardAvoidingView>
```

### 트러블슈팅

#### 문제 1: 키보드가 열려도 화면이 안 올라감

**원인**:
- `behavior` 값이 잘못 설정됨
- `style`에 `flex: 1`이 없음
- Android에서 `app.json` 설정 누락

**해결책**:

1. `behavior` 확인:
```jsx
behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
```

2. `style`에 `flex: 1` 추가:
```jsx
style={{ flex: 1 }}
```

3. `app.json` 확인:
```json
{
  "expo": {
    "android": {
      "softwareKeyboardLayoutMode": "pan"
    }
  }
}
```

#### 문제 2: 너무 많이 올라감

**원인**: `keyboardVerticalOffset` 값이 너무 큼

**해결책**: 값을 줄이기

```jsx
// 기존: 50
keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 50}

// 수정: 20
keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
```

#### 문제 3: iOS에서 동작 안 함

**원인**: 
- `behavior="padding"` 대신 다른 값 사용
- 헤더 높이를 고려하지 않음

**해결책**:

1. `behavior="padding"` 사용
2. 헤더가 있다면 `keyboardVerticalOffset`을 음수로 설정

```jsx
<KeyboardAvoidingView
  behavior="padding"
  keyboardVerticalOffset={-60}  // 헤더 높이 60px인 경우
>
```

#### 문제 4: Android 에뮬레이터에서 테스트 안 됨

**원인**: 에뮬레이터 설정 문제

**해결책**:

1. 에뮬레이터 설정에서 "Show keyboard" 옵션 활성화
2. 실제 기기에서도 테스트 권장

---

## 체크리스트

새로운 화면에 KeyboardAvoidingView를 적용할 때:

- [ ] Search와 검색 결과를 모두 포함하도록 상위에서 감싸기
- [ ] `behavior`를 Platform별로 설정 (`iOS: 'padding'`, `Android: 'height'`)
- [ ] `style`에 `flex: 1` 포함
- [ ] `keyboardVerticalOffset` 적절히 설정
- [ ] FlatList/ScrollView에 `keyboardShouldPersistTaps="handled"` 추가
- [ ] Android: `app.json`에 `softwareKeyboardLayoutMode: "pan"` 확인
- [ ] 실제 기기와 에뮬레이터에서 모두 테스트

---

## 참고 자료

- [React Native KeyboardAvoidingView 공식 문서](https://reactnative.dev/docs/keyboardavoidingview)
- [Expo Android 키보드 설정](https://docs.expo.dev/versions/latest/config/app/#softwarekeyboardlayoutmode)

---

## 요약

1. **KeyboardAvoidingView는 Search와 검색 결과를 모두 포함**하도록 상위 컴포넌트에서 사용
2. **Platform별 behavior 설정**: iOS는 `'padding'`, Android는 `'height'`
3. **keyboardVerticalOffset으로 조절**: 필요에 따라 값을 조정
4. **FlatList에 `keyboardShouldPersistTaps="handled"` 추가**
5. **Android는 `app.json` 설정도 확인**

**핵심**: 재사용 가능한 컴포넌트 내부가 아닌, **사용하는 화면에서 적용**하는 것이 가장 중요합니다!
