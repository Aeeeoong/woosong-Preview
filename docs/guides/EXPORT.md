# JavaScript/React Export 가이드: Named Export vs Default Export

## 📚 목차
1. [개요](#개요)
2. [Named Export (이름 있는 내보내기)](#named-export-이름-있는-내보내기)
3. [Default Export (기본 내보내기)](#default-export-기본-내보내기)
4. [실제 코드 예시](#실제-코드-예시)
5. [언제 무엇을 사용해야 할까?](#언제-무엇을-사용해야-할까)
6. [혼합 사용](#혼합-사용)
7. [자주 하는 실수](#자주-하는-실수)
8. [요약](#요약)

---

## 개요

JavaScript/React에서 모듈을 다른 파일에서 사용하려면 `export`를 사용해야 합니다. 
두 가지 주요 방식이 있습니다:

1. **Named Export (이름 있는 내보내기)**: 여러 개를 내보낼 수 있고, 이름이 정확히 일치해야 함
2. **Default Export (기본 내보내기)**: 파일당 하나만 내보낼 수 있고, 이름을 자유롭게 변경 가능

---

## Named Export (이름 있는 내보내기)

### 특징
- ✅ **여러 개를 내보낼 수 있음**: 한 파일에서 여러 변수, 함수, 상수를 내보낼 수 있습니다
- ✅ **이름이 중요함**: 내보낼 때 사용한 이름과 가져올 때 사용하는 이름이 정확히 일치해야 합니다
- ✅ **중괄호 `{}` 사용**: 가져올 때 중괄호를 반드시 사용해야 합니다

### 선언 방법

#### 방법 1: 선언과 동시에 export
```javascript
// ✅ 상수 내보내기
export const DEFAULT_SEARCH_CATEGORIES = [
  { label: '전체', value: 'all' },
  { label: '학교공지', value: 'school' },
];

// ✅ 함수 내보내기
export function calculateTotal(price, quantity) {
  return price * quantity;
}

// ✅ 변수 내보내기
export let currentUser = null;
```

#### 방법 2: 선언 후 별도로 export
```javascript
// 먼저 선언
const DEFAULT_SEARCH_CATEGORIES = [
  { label: '전체', value: 'all' },
];

function calculateTotal(price, quantity) {
  return price * quantity;
}

// 나중에 export
export { DEFAULT_SEARCH_CATEGORIES, calculateTotal };
```

### 가져오기 (Import)

```javascript
// ✅ 정확한 이름으로 가져오기 (중괄호 필수!)
import { DEFAULT_SEARCH_CATEGORIES, calculateTotal } from './Search';

// ✅ 이름 변경해서 가져오기 (as 키워드 사용)
import { DEFAULT_SEARCH_CATEGORIES as Categories } from './Search';

// ✅ 모든 named export를 한 번에 가져오기
import * as SearchUtils from './Search';
// 사용: SearchUtils.DEFAULT_SEARCH_CATEGORIES
```

### ❌ 잘못된 사용 예시

```javascript
// ❌ 중괄호 없이 가져오기 (에러 발생!)
import DEFAULT_SEARCH_CATEGORIES from './Search';

// ❌ 이름이 다름 (에러 발생!)
import { SEARCH_CATEGORIES } from './Search'; // 원래 이름은 DEFAULT_SEARCH_CATEGORIES
```

---

## Default Export (기본 내보내기)

### 특징
- ✅ **파일당 하나만**: 한 파일에서 default export는 오직 하나만 가능합니다
- ✅ **이름이 자유로움**: 가져올 때 원하는 이름을 사용할 수 있습니다
- ✅ **중괄호 없음**: 가져올 때 중괄호를 사용하지 않습니다

### 선언 방법

#### 방법 1: 함수 선언과 동시에 export default
```javascript
// ✅ 함수를 바로 default export
export default function Search({ categories, onSubmit }) {
  return <View>...</View>;
}

// ✅ 화살표 함수도 가능
export default const Search = ({ categories, onSubmit }) => {
  return <View>...</View>;
};
```

#### 방법 2: 선언 후 별도로 export default
```javascript
// 먼저 함수 선언
function Search({ categories, onSubmit }) {
  return <View>...</View>;
}

// 나중에 default export
export default Search;

// 또는 React.memo로 감싸서 export (성능 최적화)
export default React.memo(Search);
```

#### 방법 3: 익명 함수로 export default
```javascript
export default function({ categories, onSubmit }) {
  return <View>...</View>;
}
```

### 가져오기 (Import)

```javascript
// ✅ 원하는 이름으로 가져오기 가능 (중괄호 없음!)
import Search from './Search';
import MySearchComponent from './Search';  // 같은 파일인데 이름 다르게도 가능!
import 검색컴포넌트 from './Search';  // 한글 이름도 가능!

// ✅ 이름 변경해서 가져오기
import SearchComponent from './Search';
```

### ❌ 잘못된 사용 예시

```javascript
// ❌ 중괄호 사용 (에러 발생!)
import { Search } from './Search';

// ❌ 여러 개를 default import (불가능!)
import Search, AnotherComponent from './Search'; // 에러!
```

---

## 실제 코드 예시

### 예시 1: Search.js 파일

```javascript
// src/components/Search.js

// ✅ Named Export: 상수 내보내기
export const DEFAULT_SEARCH_CATEGORIES = [
  { label: '전체', value: 'all' },
  { label: '학교공지', value: 'school' },
  { label: '학과공지', value: 'department' },
  { label: '수업공지', value: 'class' },
];

// 함수 선언 (아직 export 안 함)
function Search({
  categories = DEFAULT_SEARCH_CATEGORIES,
  onSubmit,
}) {
  // ... 컴포넌트 로직
  return <View>...</View>;
}

// ✅ Default Export: 컴포넌트 내보내기
export default React.memo(Search);
```

**다른 파일에서 사용하기:**

```javascript
// 다른 파일에서
import Search from './components/Search';  // Default import (중괄호 없음)
import { DEFAULT_SEARCH_CATEGORIES } from './components/Search';  // Named import (중괄호 있음)

function MyScreen() {
  return (
    <View>
      <Search onSubmit={handleSearch} />
      {/* DEFAULT_SEARCH_CATEGORIES도 사용 가능 */}
    </View>
  );
}
```

### 예시 2: QuickLinkCarousel.js 파일

```javascript
// src/components/QuickLinkCarousel.js

// ✅ Named Export: 함수를 named로 내보내기
export function QuickLinkCarousel({ items, onPressItem }) {
  // ... 컴포넌트 로직
  return <View>...</View>;
}

// ✅ Default Export: 같은 함수를 default로도 내보내기
export default QuickLinkCarousel;
```

**다른 파일에서 사용하기:**

```javascript
// 방법 1: Default import (일반적)
import QuickLinkCarousel from './components/QuickLinkCarousel';

// 방법 2: Named import (가능하지만 덜 일반적)
import { QuickLinkCarousel } from './components/QuickLinkCarousel';

// 둘 다 같은 컴포넌트를 가져옵니다!
```

### 예시 3: LazyTabs.js 파일

```javascript
// src/components/tabs/LazyTabs.js

// ✅ 함수 선언과 동시에 default export
export default function LazyTabs({
  tabs = [],
  initialActiveKey,
  onTabChange,
}) {
  // ... 컴포넌트 로직
  return <View>...</View>;
}
```

**다른 파일에서 사용하기:**

```javascript
// ✅ 원하는 이름으로 가져오기
import LazyTabs from './components/tabs/LazyTabs';
import MyTabs from './components/tabs/LazyTabs';  // 같은 컴포넌트인데 이름 다르게!

function App() {
  return <LazyTabs tabs={myTabs} />;
}
```

---

## 언제 무엇을 사용해야 할까?

### Named Export를 사용하는 경우 ✅

1. **여러 개를 내보낼 때**
   ```javascript
   // utils.js
   export const API_URL = 'https://api.example.com';
   export function formatDate(date) { ... }
   export function formatCurrency(amount) { ... }
   export const MAX_ITEMS = 100;
   ```

2. **상수, 유틸리티 함수, 설정값 등**
   ```javascript
   // constants.js
   export const DEFAULT_SEARCH_CATEGORIES = [...];
   export const API_ENDPOINTS = { ... };
   export const COLORS = { ... };
   ```

3. **이름이 중요할 때** (다른 곳에서 정확한 이름으로 참조해야 할 때)
   ```javascript
   // hooks.js
   export function useCustomHook() { ... }
   export function useAnotherHook() { ... }
   ```

### Default Export를 사용하는 경우 ✅

1. **메인 컴포넌트나 클래스** (파일의 주요 목적이 하나일 때)
   ```javascript
   // Search.js - 이 파일의 목적은 Search 컴포넌트를 만드는 것
   export default function Search() { ... }
   ```

2. **하나의 주요 기능만 내보낼 때**
   ```javascript
   // UserService.js - 이 파일의 목적은 UserService 클래스를 만드는 것
   export default class UserService { ... }
   ```

3. **React 컴포넌트** (일반적으로)
   ```javascript
   // Button.js
   export default function Button() { ... }
   ```

---

## 혼합 사용

한 파일에서 **Named Export와 Default Export를 동시에** 사용할 수 있습니다!

```javascript
// Search.js

// ✅ Named Export: 상수
export const DEFAULT_SEARCH_CATEGORIES = [
  { label: '전체', value: 'all' },
];

// ✅ Named Export: 유틸리티 함수
export function validateSearchKeyword(keyword) {
  return keyword.trim().length > 0;
}

// ✅ Default Export: 메인 컴포넌트
export default function Search({ categories, onSubmit }) {
  // ...
}
```

**다른 파일에서 사용하기:**

```javascript
// ✅ Default와 Named를 동시에 가져오기
import Search, { DEFAULT_SEARCH_CATEGORIES, validateSearchKeyword } from './Search';

// 또는
import SearchComponent from './Search';  // Default
import { DEFAULT_SEARCH_CATEGORIES } from './Search';  // Named (별도 import 문)
```

**⚠️ 주의:** 같은 import 문에서 가져올 때는 **Default가 먼저, Named가 나중에** 와야 합니다.

```javascript
// ✅ 올바른 순서
import Search, { DEFAULT_SEARCH_CATEGORIES } from './Search';

// ❌ 잘못된 순서 (에러 발생!)
import { DEFAULT_SEARCH_CATEGORIES }, Search from './Search';
```

---

## 자주 하는 실수

### 실수 1: Named Export를 중괄호 없이 가져오기

```javascript
// ❌ 잘못된 방법
import DEFAULT_SEARCH_CATEGORIES from './Search';
// 에러: DEFAULT_SEARCH_CATEGORIES is not a default export

// ✅ 올바른 방법
import { DEFAULT_SEARCH_CATEGORIES } from './Search';
```

### 실수 2: Default Export를 중괄호로 가져오기

```javascript
// ❌ 잘못된 방법
import { Search } from './Search';
// 에러: Search is not exported (Search is a default export)

// ✅ 올바른 방법
import Search from './Search';
```

### 실수 3: 이름이 정확히 일치하지 않음 (Named Export)

```javascript
// Search.js에서
export const DEFAULT_SEARCH_CATEGORIES = [...];

// 다른 파일에서
// ❌ 잘못된 방법
import { SEARCH_CATEGORIES } from './Search';  // 이름이 다름!

// ✅ 올바른 방법
import { DEFAULT_SEARCH_CATEGORIES } from './Search';  // 정확한 이름!
```

### 실수 4: 여러 개를 Default Export 하려고 시도

```javascript
// ❌ 불가능!
export default function Component1() { ... }
export default function Component2() { ... }  // 에러! default는 하나만!

// ✅ 해결 방법 1: Named Export 사용
export function Component1() { ... }
export function Component2() { ... }

// ✅ 해결 방법 2: 객체로 묶어서 Default Export
export default {
  Component1,
  Component2,
};
```

### 실수 5: Import 순서 잘못됨 (혼합 사용 시)

```javascript
// ❌ 잘못된 순서
import { DEFAULT_SEARCH_CATEGORIES }, Search from './Search';

// ✅ 올바른 순서 (Default 먼저, Named 나중에)
import Search, { DEFAULT_SEARCH_CATEGORIES } from './Search';
```

---

## 요약

### Named Export (`export const`, `export function`)

| 특징 | 설명 |
|------|------|
| **개수** | 여러 개 가능 |
| **이름** | 정확히 일치해야 함 |
| **Import 문법** | `import { 이름 } from '파일'` (중괄호 필수) |
| **사용 예시** | 상수, 유틸리티 함수, 여러 컴포넌트 |
| **이름 변경** | `import { 원래이름 as 새이름 }` |

### Default Export (`export default`)

| 특징 | 설명 |
|------|------|
| **개수** | 파일당 하나만 |
| **이름** | 자유롭게 변경 가능 |
| **Import 문법** | `import 이름 from '파일'` (중괄호 없음) |
| **사용 예시** | 메인 컴포넌트, 주요 클래스 |
| **이름 변경** | `import 원하는이름 from '파일'` |

### 빠른 참조표

```javascript
// ========== 내보내기 (Export) ==========

// Named Export
export const 상수 = 값;
export function 함수() { }
export { 변수1, 변수2 };

// Default Export
export default function 컴포넌트() { }
export default 변수;
export default { 객체 };

// ========== 가져오기 (Import) ==========

// Named Import (중괄호 필수!)
import { 상수, 함수 } from './파일';

// Default Import (중괄호 없음!)
import 컴포넌트 from './파일';

// 혼합 (Default 먼저, Named 나중에)
import 컴포넌트, { 상수, 함수 } from './파일';
```

### 기억할 포인트 ✨

1. **Named Export**: 중괄호 `{}` 사용, 이름 정확히 일치
2. **Default Export**: 중괄호 없음, 이름 자유롭게
3. **혼합 사용 가능**: 한 파일에서 둘 다 사용 가능
4. **Import 순서**: Default 먼저, Named 나중에
5. **React 컴포넌트**: 보통 Default Export 사용

---

## 연습 문제

다음 코드를 보고 문제를 찾아보세요:

```javascript
// utils.js
export const API_URL = 'https://api.example.com';
export default function fetchData() { ... }

// App.js
import { fetchData } from './utils';  // 문제 1
import API_URL from './utils';  // 문제 2
```

**정답:**
- 문제 1: `fetchData`는 default export인데 중괄호로 가져옴 → `import fetchData from './utils'`
- 문제 2: `API_URL`은 named export인데 중괄호 없이 가져옴 → `import { API_URL } from './utils'`

---

**작성일**: 2024년  
**대상**: JavaScript/React 신입 개발자  
**참고 파일**: `src/components/Search.js`, `src/components/QuickLinkCarousel.js`, `src/components/tabs/LazyTabs.js`

