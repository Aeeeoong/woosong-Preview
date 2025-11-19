# Search 컴포넌트 가이드

이 문서는 Search 컴포넌트의 구조, 로직, 사용법을 신입 개발자도 이해할 수 있도록 상세하게 설명합니다.

## 📋 목차

1. [컴포넌트 개요](#컴포넌트-개요)
2. [주요 기능](#주요-기능)
3. [Props 설명](#props-설명)
4. [상태 관리](#상태-관리)
5. [이벤트 핸들러](#이벤트-핸들러)
6. [UI 구조](#ui-구조)
7. [사용 예시](#사용-예시)
8. [커스터마이징](#커스터마이징)
9. [주의사항](#주의사항)

---

## 컴포넌트 개요

Search 컴포넌트는 **검색 UI를 제공하는 재사용 가능한 컴포넌트**입니다.

### 핵심 설계 원칙

- **단일 책임 원칙 (SRP)**: 검색 조건 입력만 담당하고, 실제 필터링/렌더링은 상위 컴포넌트에서 처리
- **제어 컴포넌트 패턴**: 상태는 상위 컴포넌트에서 관리하고, Search는 UI와 이벤트만 처리
- **재사용성**: 다양한 화면에서 동일한 검색 UI를 사용할 수 있도록 범용적으로 설계

### 파일 위치

```
src/components/Search.js
```

---

## 주요 기능

### 1. 카테고리 선택
- 드롭다운 버튼을 통해 카테고리 선택
- 모달 다이얼로그로 카테고리 목록 표시
- 선택된 카테고리 하이라이트 표시

### 2. 키워드 입력
- 텍스트 입력 필드
- 실시간 키워드 변경 감지 (선택적)
- 키보드의 "검색" 버튼으로 검색 실행

### 3. 검색 실행
- 검색 버튼 클릭 또는 키보드 Enter로 검색
- 로딩 상태 표시
- 중복 요청 방지

### 4. 로딩 상태
- 검색 중일 때 로딩 인디케이터 표시
- 로딩 중에는 검색 버튼 비활성화

---

## Props 설명

### 필수/선택 여부 판단 방법

JavaScript/React에서 props의 필수/선택 여부를 판단하는 방법:

1. **기본값(Default Value)이 있으면 → 선택적**
   ```javascript
   categories = DEFAULT_SEARCH_CATEGORIES  // 선택적
   loading = false                         // 선택적
   ```

2. **옵셔널 체이닝(`?.`)을 사용하면 → 선택적**
   ```javascript
   onSubmit?.({ ... })           // 선택적
   onCategoryChange?.(category)  // 선택적
   ```

3. **조건부로 사용하면 → 선택적**
   ```javascript
   if (defaultCategoryValue) { ... }  // 선택적
   ```

4. **JSDoc 주석에서 `[prop]`로 표시되면 → 선택적**
   ```javascript
   /**
    * @param {string} [props.defaultCategoryValue] - 선택적
    */
   ```

### 필수 Props

없음 (모든 props가 선택사항)

### 선택 Props

| Prop | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `categories` | `Array<{label: string, value: string}>` | `DEFAULT_SEARCH_CATEGORIES` | 검색 카테고리 목록 |
| `defaultCategoryValue` | `string` | `undefined` | 초기 선택 카테고리 값 |
| `loading` | `boolean` | `false` | 검색 로딩 상태 |
| `onSubmit` | `Function` | `undefined` | 검색 실행 시 호출되는 콜백 |
| `onCategoryChange` | `Function` | `undefined` | 카테고리 변경 시 호출되는 콜백 |
| `onKeywordChange` | `Function` | `undefined` | 키워드 변경 시 호출되는 콜백 |

### Props 상세 설명

#### `categories`

검색 카테고리 목록입니다. 각 항목은 `{ label, value }` 형태입니다.

```javascript
const categories = [
  { label: '전체', value: 'all' },
  { label: '학교공지', value: 'school' },
  { label: '학과공지', value: 'department' },
];
```

**기본값**: `DEFAULT_SEARCH_CATEGORIES`

#### `defaultCategoryValue`

초기에 선택될 카테고리 값입니다. `categories` 배열의 `value`와 일치해야 합니다.

```javascript
<Search defaultCategoryValue="all" />
```

#### `loading`

검색이 진행 중인지 여부를 나타냅니다. `true`일 때:
- 검색 버튼이 비활성화됩니다
- 검색 버튼에 로딩 인디케이터가 표시됩니다
- `onSubmit`이 호출되지 않습니다

```javascript
<Search loading={isSearching} />
```

#### `onSubmit`

검색 버튼 클릭 또는 키보드 Enter 시 호출됩니다.

**함수 시그니처:**
```javascript
onSubmit({ category, keyword }) => void
```

**파라미터:**
- `category`: 현재 선택된 카테고리 객체 `{ label: string, value: string }`
- `keyword`: 입력된 키워드 (앞뒤 공백 제거됨)

**예시:**
```javascript
const handleSearch = ({ category, keyword }) => {
  console.log('카테고리:', category.value); // 'all', 'school' 등
  console.log('키워드:', keyword); // '검색어'
  
  // 실제 검색 로직 실행
  filterData(category.value, keyword);
};

<Search onSubmit={handleSearch} />
```

#### `onCategoryChange`

카테고리가 변경될 때마다 호출됩니다 (검색 실행 전).

**함수 시그니처:**
```javascript
onCategoryChange(category) => void
```

**파라미터:**
- `category`: 선택된 카테고리 객체 `{ label: string, value: string }`

**예시:**
```javascript
const handleCategoryChange = (category) => {
  console.log('카테고리 변경:', category.value);
  // 카테고리 변경 시 추가 로직 실행
};

<Search onCategoryChange={handleCategoryChange} />
```

#### `onKeywordChange`

키워드가 변경될 때마다 호출됩니다 (실시간).

**함수 시그니처:**
```javascript
onKeywordChange(keyword) => void
```

**파라미터:**
- `keyword`: 현재 입력된 키워드 (공백 포함)

**예시:**
```javascript
const handleKeywordChange = (keyword) => {
  console.log('키워드 변경:', keyword);
  // 실시간 검색 또는 자동완성 로직 실행
};

<Search onKeywordChange={handleKeywordChange} />
```

---

## 상태 관리

### 내부 상태 (Local State)

Search 컴포넌트는 다음 상태를 내부적으로 관리합니다:

```javascript
// 선택된 카테고리
const [selectedCategory, setSelectedCategory] = useState(initialCategory);

// 입력된 키워드
const [keyword, setKeyword] = useState('');

// 카테고리 선택 모달 표시 여부
const [selectorVisible, setSelectorVisible] = useState(false);
```

### 상태 초기화

#### `selectedCategory` 초기화

```javascript
const initialCategory = useMemo(() => {
  if (!resolvedCategories.length) {
    return { label: '', value: '' };
  }

  // defaultCategoryValue가 있으면 해당 카테고리 찾기
  if (defaultCategoryValue) {
    const matched = resolvedCategories.find(
      (item) => item.value === defaultCategoryValue
    );
    if (matched) {
      return matched;
    }
  }

  // 없으면 첫 번째 카테고리
  return resolvedCategories[0];
}, [resolvedCategories, defaultCategoryValue]);
```

**동작:**
1. `defaultCategoryValue`가 제공되면 → 해당 카테고리 선택
2. 없으면 → 첫 번째 카테고리 선택
3. 카테고리가 없으면 → 빈 객체

#### 카테고리 목록 변경 시 자동 업데이트

```javascript
useEffect(() => {
  setSelectedCategory((prev) => {
    if (!resolvedCategories.length) {
      return { label: '', value: '' };
    }

    // 현재 선택이 여전히 유효한지 확인
    if (prev?.value) {
      const stillValid = resolvedCategories.find(
        (item) => item.value === prev.value
      );
      if (stillValid) {
        return stillValid; // 유효하면 유지
      }
    }

    // 유효하지 않으면 첫 번째 카테고리로 변경
    return resolvedCategories[0] ?? prev;
  });
}, [resolvedCategories]);
```

**동작:**
- 카테고리 목록이 변경되면 현재 선택이 여전히 유효한지 확인
- 유효하지 않으면 첫 번째 카테고리로 자동 변경

---

## 이벤트 핸들러

### 1. `handleKeywordChange`

키워드 입력 시 호출됩니다.

```javascript
const handleKeywordChange = (value) => {
  setKeyword(value);              // 내부 상태 업데이트
  onKeywordChange?.(value);       // 상위 컴포넌트에 알림
};
```

**동작:**
1. 내부 `keyword` 상태 업데이트
2. `onKeywordChange` 콜백 호출 (제공된 경우)

### 2. `handleSelectCategory`

카테고리 선택 시 호출됩니다.

```javascript
const handleSelectCategory = (category) => {
  setSelectedCategory(category);  // 내부 상태 업데이트
  onCategoryChange?.(category);  // 상위 컴포넌트에 알림
  setSelectorVisible(false);      // 모달 닫기
};
```

**동작:**
1. 선택된 카테고리로 상태 업데이트
2. `onCategoryChange` 콜백 호출 (제공된 경우)
3. 카테고리 선택 모달 닫기

### 3. `handleSearch`

검색 실행 시 호출됩니다.

```javascript
const handleSearch = () => {
  if (loading) {
    return; // 로딩 중이면 무시
  }
  onSubmit?.({
    category: selectedCategory,
    keyword: keyword.trim(), // 앞뒤 공백 제거
  });
};
```

**동작:**
1. 로딩 중이면 무시 (중복 요청 방지)
2. `onSubmit` 콜백 호출 (제공된 경우)
3. 키워드의 앞뒤 공백 자동 제거

**호출 시점:**
- 검색 버튼 클릭
- 키보드의 "검색" 버튼 (Enter) 누름

---

## UI 구조

### 레이아웃

```
┌─────────────────────────────────────────┐
│ [카테고리 선택] [검색어 입력...] [🔍] │
└─────────────────────────────────────────┘
```

### 컴포넌트 구조

```
Search
├─ View (searchContainer)
│  └─ View (searchRow)
│     ├─ Pressable (selectBoxTrigger) - 카테고리 선택 버튼
│     │  ├─ Text (selectBoxLabel) - 선택된 카테고리 표시
│     │  └─ RemixIcon - 드롭다운 아이콘
│     │
│     └─ View (searchInputWrapper) - 검색 입력 영역
│        ├─ TextInput - 키워드 입력 필드
│        └─ Pressable (searchButton) - 검색 버튼
│           ├─ ActivityIndicator (로딩 중)
│           └─ RemixIcon (검색 아이콘)
│
└─ Portal (카테고리 선택 모달)
   └─ Dialog
      ├─ Dialog.Title - "공지 구분 선택"
      ├─ Dialog.ScrollArea
      │  └─ View (selectDialogList)
      │     └─ Pressable[] (selectDialogOption) - 카테고리 목록
      │        ├─ Text - 카테고리 라벨
      │        └─ RemixIcon (체크 아이콘, 선택된 경우만)
      └─ Dialog.Actions
         └─ Button - "닫기"
```

### 스타일 특징

#### 카테고리 선택 버튼
- 최소 너비: 140px
- 높이: 40px
- 테두리와 배경색으로 구분

#### 검색 입력 영역
- `flex: 1`로 남은 공간 차지
- 검색 버튼이 오른쪽에 위치

#### 카테고리 선택 모달
- `react-native-paper`의 `Dialog` 사용
- `Portal`을 사용하여 최상위 레벨에 렌더링
- 선택된 항목은 체크 아이콘과 강조 색상으로 표시

---

## 사용 예시

### 예시 1: 기본 사용법

```javascript
import Search from '../components/Search';

export default function MyScreen() {
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = ({ category, keyword }) => {
    setIsSearching(true);
    
    // 검색 로직 실행
    setTimeout(() => {
      const filtered = filterData(category.value, keyword);
      setResults(filtered);
      setIsSearching(false);
    }, 500);
  };

  return (
    <View>
      <Search
        loading={isSearching}
        onSubmit={handleSearch}
      />
      {/* 검색 결과 표시 */}
    </View>
  );
}
```

### 예시 2: 커스텀 카테고리 사용

```javascript
import Search from '../components/Search';

const customCategories = [
  { label: '전체', value: 'all' },
  { label: '제목', value: 'title' },
  { label: '내용', value: 'content' },
  { label: '작성자', value: 'author' },
];

export default function MyScreen() {
  return (
    <Search
      categories={customCategories}
      defaultCategoryValue="title"
      onSubmit={handleSearch}
    />
  );
}
```

### 예시 3: 실시간 검색 (Debounce 포함)

```javascript
import { useCallback, useEffect, useRef, useState } from 'react';
import Search from '../components/Search';

export default function MyScreen() {
  const [keyword, setKeyword] = useState('');
  const debounceTimerRef = useRef(null);

  const handleKeywordChange = useCallback((newKeyword) => {
    setKeyword(newKeyword);
    
    // 이전 타이머 취소
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    
    // 500ms 후 검색 실행
    debounceTimerRef.current = setTimeout(() => {
      if (newKeyword.trim()) {
        performSearch(newKeyword);
      }
    }, 500);
  }, []);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  return (
    <Search
      onKeywordChange={handleKeywordChange}
      onSubmit={handleSearch}
    />
  );
}
```

### 예시 4: 실제 프로젝트 사용 예시 (NoticeMessageScreen)

```javascript
// src/screens/notifications/NoticeMessageScreen.js
import Search, { DEFAULT_SEARCH_CATEGORIES } from '../../components/Search';

export default function NoticeMessageScreen() {
  const categories = useMemo(() => DEFAULT_SEARCH_CATEGORIES, []);
  const [results, setResults] = useState(DUMMY_NOTICE_MESSAGES);
  const [isSearching, setIsSearching] = useState(false);

  const filterMessages = useCallback((categoryValue, keyword) => {
    return DUMMY_NOTICE_MESSAGES.filter((item) => {
      // 카테고리 필터링
      const matchCategory =
        categoryValue === 'all' || item.category === categoryValue;
      
      // 키워드 필터링
      const normalizedKeyword = keyword.trim().toLowerCase();
      const matchKeyword =
        normalizedKeyword.length === 0 ||
        item.title.toLowerCase().includes(normalizedKeyword) ||
        item.author.toLowerCase().includes(normalizedKeyword);
      
      return matchCategory && matchKeyword;
    });
  }, []);

  const handleSearch = useCallback(
    ({ category, keyword }) => {
      setIsSearching(true);

      // 실제 서비스에서는 API 요청
      setTimeout(() => {
        const nextResults = filterMessages(category.value, keyword);
        setResults(nextResults);
        setIsSearching(false);
      }, 450);
    },
    [filterMessages]
  );

  return (
    <View style={globalStyles.screenContainer}>
      <Search
        categories={categories}
        defaultCategoryValue="all"
        loading={isSearching}
        onSubmit={handleSearch}
      />
      
      {/* 검색 결과 표시 */}
      <FlatList data={results} renderItem={renderItem} />
    </View>
  );
}
```

---

## 커스터마이징

### 1. 기본 카테고리 변경

```javascript
// Search.js에서
export const DEFAULT_SEARCH_CATEGORIES = [
  { label: '전체', value: 'all' },
  { label: '학교공지', value: 'school' },
  { label: '학과공지', value: 'department' },
  { label: '수업공지', value: 'class' },
];
```

### 2. 카테고리별로 다른 기본값 설정

```javascript
<Search
  categories={categories}
  defaultCategoryValue="school" // 학교공지가 기본 선택
  onSubmit={handleSearch}
/>
```

### 3. 검색 플레이스홀더 변경

현재는 하드코딩되어 있지만, props로 받도록 수정할 수 있습니다:

```javascript
// Search.js 수정 예시
function Search({
  // ... 기존 props
  placeholder = "검색어를 입력하세요",
}) {
  return (
    <TextInput
      placeholder={placeholder}
      // ...
    />
  );
}
```

### 4. 모달 제목 변경

현재는 하드코딩되어 있지만, props로 받도록 수정할 수 있습니다:

```javascript
// Search.js 수정 예시
function Search({
  // ... 기존 props
  dialogTitle = "공지 구분 선택",
}) {
  return (
    <Dialog.Title>{dialogTitle}</Dialog.Title>
  );
}
```

---

## 상태 흐름도

### 검색 실행 흐름

```
1. 사용자가 키워드 입력
   ↓
2. handleKeywordChange 호출
   ↓
3. keyword 상태 업데이트
   ↓
4. onKeywordChange 콜백 호출 (선택적)
   ↓
5. 사용자가 검색 버튼 클릭 또는 Enter
   ↓
6. handleSearch 호출
   ↓
7. loading이 false인지 확인
   ↓
8. onSubmit 콜백 호출
   ↓
9. 상위 컴포넌트에서 검색 실행
```

### 카테고리 선택 흐름

```
1. 사용자가 카테고리 선택 버튼 클릭
   ↓
2. setSelectorVisible(true) - 모달 열기
   ↓
3. 사용자가 모달에서 카테고리 선택
   ↓
4. handleSelectCategory 호출
   ↓
5. setSelectedCategory(category) - 상태 업데이트
   ↓
6. onCategoryChange 콜백 호출 (선택적)
   ↓
7. setSelectorVisible(false) - 모달 닫기
```

---

## 주의사항

### 1. React.memo 사용

```javascript
export default React.memo(Search);
```

**이유:**
- Search 컴포넌트는 props가 변경되지 않으면 리렌더링할 필요가 없습니다
- `React.memo`로 불필요한 리렌더링을 방지합니다

**주의:**
- 콜백 함수는 `useCallback`으로 메모이제이션하는 것이 좋습니다

### 2. Portal 사용

카테고리 선택 모달은 `react-native-paper`의 `Portal`을 사용합니다.

**이유:**
- 모달이 다른 컴포넌트 위에 올바르게 표시되도록 하기 위함
- Drawer나 다른 모달 내부에서도 정상 작동

### 3. 키워드 공백 처리

```javascript
onSubmit?.({
  category: selectedCategory,
  keyword: keyword.trim(), // 앞뒤 공백 자동 제거
});
```

검색 시 키워드의 앞뒤 공백이 자동으로 제거됩니다.

### 4. 로딩 상태 관리

```javascript
const handleSearch = () => {
  if (loading) {
    return; // 로딩 중이면 무시
  }
  // ...
};
```

로딩 중에는 검색이 실행되지 않습니다. 상위 컴포넌트에서 `loading` 상태를 올바르게 관리해야 합니다.

### 5. 카테고리 목록 변경 시 자동 처리

카테고리 목록이 변경되면:
- 현재 선택이 여전히 유효한지 확인
- 유효하지 않으면 첫 번째 카테고리로 자동 변경

이를 통해 카테고리 목록이 동적으로 변경되어도 오류가 발생하지 않습니다.

---

## 실제 사용 예시 분석

### NoticeMessageScreen에서의 사용

```javascript
// 1. 카테고리 준비
const categories = useMemo(() => DEFAULT_SEARCH_CATEGORIES, []);

// 2. 검색 핸들러 정의
const handleSearch = useCallback(
  ({ category, keyword }) => {
    setIsSearching(true);
    
    // 비동기 검색 시뮬레이션
    setTimeout(() => {
      const nextResults = filterMessages(category.value, keyword);
      setResults(nextResults);
      setIsSearching(false);
    }, 450);
  },
  [filterMessages]
);

// 3. Search 컴포넌트 사용
<Search
  categories={categories}
  defaultCategoryValue="all"
  loading={isSearching}
  onSubmit={handleSearch}
/>
```

**핵심 포인트:**
- `categories`는 `useMemo`로 메모이제이션
- `handleSearch`는 `useCallback`으로 메모이제이션
- `loading` 상태를 올바르게 관리
- 실제 필터링 로직은 상위 컴포넌트에서 처리

---

## 데이터 흐름

### 1. 초기 렌더링

```
1. Search 컴포넌트 마운트
   ↓
2. initialCategory 계산
   - defaultCategoryValue가 있으면 해당 카테고리
   - 없으면 첫 번째 카테고리
   ↓
3. selectedCategory 상태 초기화
   ↓
4. UI 렌더링 (기본 카테고리 선택됨)
```

### 2. 카테고리 변경

```
1. 사용자가 카테고리 선택 버튼 클릭
   ↓
2. selectorVisible = true (모달 열림)
   ↓
3. 사용자가 카테고리 선택
   ↓
4. handleSelectCategory 호출
   ↓
5. selectedCategory 업데이트
   ↓
6. onCategoryChange 콜백 호출
   ↓
7. selectorVisible = false (모달 닫힘)
```

### 3. 검색 실행

```
1. 사용자가 키워드 입력
   ↓
2. keyword 상태 업데이트
   ↓
3. onKeywordChange 콜백 호출 (선택적)
   ↓
4. 사용자가 검색 버튼 클릭
   ↓
5. handleSearch 호출
   ↓
6. loading 확인 (true면 중단)
   ↓
7. onSubmit 콜백 호출
   ↓
8. 상위 컴포넌트에서 검색 실행
   ↓
9. loading = true (상위 컴포넌트에서)
   ↓
10. 검색 완료 후 loading = false
```

---

## 성능 최적화

### 1. React.memo

```javascript
export default React.memo(Search);
```

**효과:**
- props가 변경되지 않으면 리렌더링하지 않음
- 불필요한 재계산 방지

### 2. useMemo 사용

```javascript
const resolvedCategories = useMemo(
  () => (categories?.length ? categories : DEFAULT_SEARCH_CATEGORIES),
  [categories]
);

const initialCategory = useMemo(() => {
  // ...
}, [resolvedCategories, defaultCategoryValue]);
```

**효과:**
- `categories`나 `defaultCategoryValue`가 변경되지 않으면 재계산하지 않음

### 3. 콜백 함수 메모이제이션 (상위 컴포넌트에서)

```javascript
// ✅ 좋은 예시
const handleSearch = useCallback(
  ({ category, keyword }) => {
    // 검색 로직
  },
  [dependencies]
);

// ❌ 나쁜 예시
const handleSearch = ({ category, keyword }) => {
  // 검색 로직
};
```

**효과:**
- 콜백 함수가 매번 새로 생성되지 않음
- Search 컴포넌트의 불필요한 리렌더링 방지

---

## 자주 묻는 질문 (FAQ)

### Q1: 검색 결과를 Search 컴포넌트 내부에서 관리할 수 있나요?

**A**: 아니요. Search 컴포넌트는 **UI와 이벤트만 담당**하고, 실제 데이터 필터링은 상위 컴포넌트에서 처리합니다. 이는 단일 책임 원칙(SRP)을 따르기 위함입니다.

### Q2: 실시간 검색을 구현하려면?

**A**: `onKeywordChange` 콜백을 사용하고, debounce를 적용하세요:

```javascript
const [keyword, setKeyword] = useState('');
const debounceTimerRef = useRef(null);

const handleKeywordChange = (newKeyword) => {
  setKeyword(newKeyword);
  
  if (debounceTimerRef.current) {
    clearTimeout(debounceTimerRef.current);
  }
  
  debounceTimerRef.current = setTimeout(() => {
    performSearch(newKeyword);
  }, 500);
};

<Search onKeywordChange={handleKeywordChange} />
```

### Q3: 카테고리를 동적으로 변경할 수 있나요?

**A**: 네, `categories` prop을 변경하면 자동으로 반영됩니다:

```javascript
const [categories, setCategories] = useState(DEFAULT_SEARCH_CATEGORIES);

// 나중에 변경
setCategories([
  { label: '전체', value: 'all' },
  { label: '새 카테고리', value: 'new' },
]);

<Search categories={categories} />
```

### Q4: 검색 버튼을 숨기고 싶어요.

**A**: 현재는 지원하지 않습니다. 필요하면 props를 추가하여 조건부 렌더링하도록 수정할 수 있습니다.

### Q5: 모달 대신 드롭다운을 사용하고 싶어요.

**A**: 현재는 `react-native-paper`의 `Dialog`를 사용합니다. 드롭다운으로 변경하려면 컴포넌트를 수정해야 합니다.

---

## 요약

### 핵심 개념

1. **제어 컴포넌트**: 상태는 상위에서 관리, Search는 UI만 담당
2. **단일 책임**: 검색 조건 입력만 담당, 필터링은 상위에서 처리
3. **재사용성**: 다양한 화면에서 동일한 검색 UI 사용 가능

### 주요 기능

- ✅ 카테고리 선택 (모달 다이얼로그)
- ✅ 키워드 입력
- ✅ 검색 실행 (버튼 또는 Enter)
- ✅ 로딩 상태 표시
- ✅ 중복 요청 방지

### 사용 패턴

```javascript
<Search
  categories={categories}
  defaultCategoryValue="all"
  loading={isSearching}
  onSubmit={handleSearch}
  onCategoryChange={handleCategoryChange}  // 선택적
  onKeywordChange={handleKeywordChange}    // 선택적
/>
```

이 가이드를 통해 Search 컴포넌트를 효과적으로 사용할 수 있습니다!

