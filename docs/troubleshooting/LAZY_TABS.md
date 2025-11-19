# LazyTabs의 mountedKeys 초기화 코드 상세 설명

## 📍 코드 위치

```javascript
// src/components/tabs/LazyTabs.js (51-53번째 줄)
const [mountedKeys, setMountedKeys] = useState(() =>
  derivedInitialKey ? new Set([derivedInitialKey]) : new Set()
);
```

---

## 🎯 이 코드의 목적

이 코드는 **"한 번이라도 마운트된 탭들의 키를 추적하는 Set"**을 초기화합니다.

### 왜 필요한가요?

1. **상태 보존**: 사용자가 탭을 전환했다가 다시 돌아왔을 때, 스크롤 위치나 입력한 내용이 유지되어야 합니다.
2. **성능 최적화**: 이미 로드된 탭은 다시 로드할 필요가 없습니다.
3. **사용자 경험**: 탭을 빠르게 전환할 수 있습니다.

---

## 📖 코드 분석

### 1. `useState`의 초기화 함수 사용

```javascript
useState(() => ...)  // 함수를 전달하는 방식
```

#### useState의 두 가지 초기화 방식

**방식 1: 값을 직접 전달**
```javascript
// ❌ 비효율적인 방법
const [mountedKeys, setMountedKeys] = useState(
  derivedInitialKey ? new Set([derivedInitialKey]) : new Set()
);
```

**문제점:**
- 컴포넌트가 **매번 리렌더링될 때마다** 이 표현식이 계산됩니다.
- `useState`는 첫 렌더링에서만 초기값을 사용하지만, 불필요한 계산이 계속 발생합니다.
- `new Set()` 같은 객체 생성 작업이 매번 실행되어 성능 낭비가 발생할 수 있습니다.

**방식 2: 함수를 전달 (Lazy Initialization)**
```javascript
// ✅ 효율적인 방법
const [mountedKeys, setMountedKeys] = useState(() =>
  derivedInitialKey ? new Set([derivedInitialKey]) : new Set()
);
```

**장점:**
- 함수는 **초기 렌더링 시에만 한 번** 실행됩니다.
- 이후 리렌더링에서는 함수를 실행하지 않고 이전 상태 값을 재사용합니다.
- 무거운 계산이나 객체 생성이 필요한 경우 성능상 유리합니다.

#### 동작 비교

```javascript
// 예시: 컴포넌트가 3번 리렌더링되는 경우

// ❌ 값을 직접 전달
useState(new Set([derivedInitialKey]))
// 렌더링 1: Set 생성 → 사용
// 렌더링 2: Set 생성 (불필요) → 무시
// 렌더링 3: Set 생성 (불필요) → 무시

// ✅ 함수를 전달
useState(() => new Set([derivedInitialKey]))
// 렌더링 1: 함수 실행 → Set 생성 → 사용
// 렌더링 2: 함수 실행 안 함 → 이전 값 재사용
// 렌더링 3: 함수 실행 안 함 → 이전 값 재사용
```

**핵심 차이점:**
- **값을 직접 전달**: 매 렌더링마다 초기값 표현식이 계산됨 (비효율적)
- **함수를 전달**: 초기 렌더링 시에만 함수가 실행됨 (효율적)

---

### 2. `Set` 자료구조 사용

```javascript
new Set([derivedInitialKey])
```

**왜 배열이 아닌 Set을 사용하나요?**

#### Set의 장점:

1. **중복 제거 자동**
   ```javascript
   const set = new Set(['a', 'b', 'a']);
   console.log(set); // Set(2) { 'a', 'b' } - 중복 자동 제거
   ```

2. **빠른 조회 성능**
   ```javascript
   // Set: O(1) - 매우 빠름
   set.has('a'); // true
   
   // Array: O(n) - 느림 (배열 전체를 순회해야 함)
   array.includes('a'); // true
   ```

3. **명확한 의도 표현**
   - Set은 "고유한 값들의 집합"을 나타냅니다.
   - 배열은 "순서가 있는 값들의 리스트"를 나타냅니다.
   - 여기서는 "어떤 탭들이 마운트되었는지"만 추적하면 되므로 Set이 적합합니다.

#### 실제 사용 예시:

```javascript
// mountedKeys에 탭 추가
setMountedKeys((prev) => {
  if (prev.has(activeKey)) {
    return prev; // 이미 있으면 변경 없음
  }
  return new Set([...prev, activeKey]); // 새로 추가
});

// 탭이 마운트되었는지 확인
if (mountedKeys.has(tab.key)) {
  // 이 탭은 이미 마운트되었으므로 렌더링
}
```

---

### 3. 삼항 연산자로 조건부 초기화

```javascript
derivedInitialKey ? new Set([derivedInitialKey]) : new Set()
```

#### 케이스 1: `derivedInitialKey`가 있는 경우

```javascript
// 예: derivedInitialKey = 'noticeBoard'
const [mountedKeys, setMountedKeys] = useState(() =>
  new Set(['noticeBoard'])
);

// 결과: Set(1) { 'noticeBoard' }
```

**의미:**
- 초기 활성 탭이 있으므로, 그 탭을 `mountedKeys`에 포함시킵니다.
- 이 탭은 처음부터 렌더링되어야 합니다.

#### 케이스 2: `derivedInitialKey`가 없는 경우

```javascript
// 예: derivedInitialKey = null
const [mountedKeys, setMountedKeys] = useState(() =>
  new Set()
);

// 결과: Set(0) {}
```

**의미:**
- 초기 활성 탭이 없으므로, 빈 Set으로 시작합니다.
- 나중에 사용자가 탭을 클릭하면 그때 추가됩니다.

---

## 🔄 전체 흐름 이해하기

### 초기 렌더링 시나리오

```javascript
// 1. 컴포넌트가 처음 마운트될 때
const derivedInitialKey = 'noticeBoard'; // 첫 번째 탭

// 2. mountedKeys 초기화
const [mountedKeys, setMountedKeys] = useState(() =>
  'noticeBoard' ? new Set(['noticeBoard']) : new Set()
);
// 결과: Set(1) { 'noticeBoard' }

// 3. 렌더링 시
{tabs.map((tab) => {
  if (!mountedKeys.has(tab.key)) {
    return null; // 'noticeBoard'는 mountedKeys에 있으므로 렌더링됨
  }
  // NoticeBoard 컴포넌트 렌더링
})}
```

### 탭 전환 시나리오

```javascript
// 1. 사용자가 "정보광장" 탭 클릭
// 2. activeKey가 'informationBoard'로 변경
// 3. useEffect 실행
useEffect(() => {
  setMountedKeys((prev) => {
    if (prev.has('informationBoard')) {
      return prev; // 이미 있으면 변경 없음
    }
    return new Set([...prev, 'informationBoard']); // 새로 추가
  });
}, [activeKey]);

// 4. mountedKeys 업데이트
// 이전: Set(1) { 'noticeBoard' }
// 이후: Set(2) { 'noticeBoard', 'informationBoard' }

// 5. 두 탭 모두 렌더링됨 (하나는 display: none)
```

---

## 💡 왜 이렇게 구현했는가?

### 대안 1: 배열 사용 (비효율적)

```javascript
// ❌ 나쁜 예시
const [mountedKeys, setMountedKeys] = useState(() =>
  derivedInitialKey ? [derivedInitialKey] : []
);

// 문제점:
// 1. 중복 체크가 느림 (O(n))
if (mountedKeys.includes(tab.key)) { ... }

// 2. 중복 추가 가능
setMountedKeys([...mountedKeys, activeKey]); // 중복 체크 필요
```

### 대안 2: 객체 사용 (불필요한 복잡성)

```javascript
// ❌ 나쁜 예시
const [mountedKeys, setMountedKeys] = useState(() =>
  derivedInitialKey ? { [derivedInitialKey]: true } : {}
);

// 문제점:
// 1. 불필요한 값(true) 저장
// 2. Set보다 직관적이지 않음
```

### 현재 구현 (Set 사용) ✅

```javascript
// ✅ 좋은 예시
const [mountedKeys, setMountedKeys] = useState(() =>
  derivedInitialKey ? new Set([derivedInitialKey]) : new Set()
);

// 장점:
// 1. 빠른 조회 (O(1))
// 2. 중복 자동 제거
// 3. 명확한 의도 표현
// 4. 메모리 효율적
```

---

## 🎓 학습 포인트

### 1. useState의 초기화 함수

```javascript
// 함수를 전달하면 초기 렌더링 시에만 실행됨
useState(() => {
  console.log('이것은 초기 렌더링 시에만 실행됩니다');
  return 초기값;
});
```

### 2. Set 자료구조

```javascript
// Set 생성
const set = new Set(['a', 'b', 'c']);

// 값 추가
set.add('d');

// 값 확인
set.has('a'); // true

// 값 삭제
set.delete('a');

// 크기 확인
set.size; // 3

// 배열로 변환
Array.from(set); // ['b', 'c', 'd']
[...set]; // ['b', 'c', 'd']
```

### 3. 스프레드 연산자와 Set

```javascript
const prev = new Set(['a', 'b']);
const next = new Set([...prev, 'c']); // Set(3) { 'a', 'b', 'c' }
```

---

## 🔍 실제 동작 확인하기

### 시나리오: 3개의 탭이 있는 경우

```javascript
// 초기 상태
tabs = [
  { key: 'noticeBoard', label: '공지사항' },
  { key: 'informationBoard', label: '정보광장' },
  { key: 'freeBoard', label: '자유게시판' }
];

// 1. 초기 렌더링
derivedInitialKey = 'noticeBoard';
mountedKeys = Set(1) { 'noticeBoard' }
// → NoticeBoard만 렌더링됨

// 2. 사용자가 "정보광장" 탭 클릭
activeKey = 'informationBoard';
mountedKeys = Set(2) { 'noticeBoard', 'informationBoard' }
// → NoticeBoard와 InformationBoard 모두 렌더링됨
// → InformationBoard는 display: flex, NoticeBoard는 display: none

// 3. 사용자가 "자유게시판" 탭 클릭
activeKey = 'freeBoard';
mountedKeys = Set(3) { 'noticeBoard', 'informationBoard', 'freeBoard' }
// → 세 탭 모두 렌더링됨 (이미 마운트된 탭은 재사용)
// → FreeBoard만 display: flex, 나머지는 display: none
```

---

## ❓ 자주 묻는 질문

### Q1: 왜 초기값을 함수로 전달하나요?

**A**: 함수를 전달하면 초기 렌더링 시에만 실행되어 불필요한 계산을 방지합니다.

**차이점:**
- **값을 직접 전달**: 매 리렌더링마다 초기값 표현식이 계산되지만, useState는 첫 렌더링에서만 사용합니다 (불필요한 계산 발생).
- **함수를 전달**: 초기 렌더링 시에만 함수가 실행되어 Set이 생성됩니다 (효율적).

```javascript
// ❌ 값을 직접 전달: 매 렌더링마다 new Set() 실행 (비효율적)
useState(new Set([derivedInitialKey]))

// ✅ 함수를 전달: 초기 렌더링 시에만 함수 실행 (효율적)
useState(() => new Set([derivedInitialKey]))
```

### Q2: Set 대신 배열을 사용하면 안 되나요?

**A**: 가능하지만 성능이 떨어집니다. Set은 O(1) 조회, 배열은 O(n) 조회입니다.

### Q3: 왜 빈 Set으로 시작하나요?

**A**: `derivedInitialKey`가 없을 수 있기 때문입니다. 예를 들어, 탭 목록이 비어있거나 초기값이 설정되지 않은 경우입니다.

### Q4: mountedKeys가 변경되면 리렌더링이 발생하나요?

**A**: 네, `setMountedKeys`를 호출하면 리렌더링이 발생합니다. 하지만 이미 마운트된 탭은 DOM에서 제거되지 않고 `display` 속성만 변경됩니다.

---

## 📝 요약

```javascript
const [mountedKeys, setMountedKeys] = useState(() =>
  derivedInitialKey ? new Set([derivedInitialKey]) : new Set()
);
```

이 코드는:

1. **초기 활성 탭이 있으면** → 그 탭을 포함한 Set 생성
2. **초기 활성 탭이 없으면** → 빈 Set 생성
3. **Set을 사용하는 이유** → 빠른 조회 성능과 중복 제거
4. **함수를 전달하는 이유** → 초기 렌더링 시에만 실행되어 효율적

**핵심 개념:**
- `mountedKeys`는 "한 번이라도 마운트된 탭들의 집합"을 추적합니다.
- 이렇게 하면 탭을 전환해도 이전 탭의 상태가 보존됩니다.

