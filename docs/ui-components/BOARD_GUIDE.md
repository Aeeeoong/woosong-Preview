# Board 컴포넌트 구조 가이드

이 문서는 Board 컴포넌트와 관련된 모든 컴포넌트들의 구조와 동작 방식을 신입 개발자도 이해할 수 있도록 상세하게 설명합니다.

## 📋 목차

1. [전체 구조 개요](#전체-구조-개요)
2. [컴포넌트 계층 구조](#컴포넌트-계층-구조)
3. [각 컴포넌트 상세 설명](#각-컴포넌트-상세-설명)
4. [데이터 흐름](#데이터-흐름)
5. [주요 기능 설명](#주요-기능-설명)
6. [실제 사용 예시](#실제-사용-예시)

---

## 전체 구조 개요

Board 컴포넌트는 홈 화면에서 사용되는 게시판 섹션으로, **공지사항**과 **정보광장** 두 개의 탭을 제공합니다.

```
홈 화면
  └─ Board 컴포넌트
      └─ LazyTabs 컴포넌트
          ├─ Tabs 컴포넌트 (탭 UI)
          └─ 탭 콘텐츠 영역
              ├─ NoticeBoard (공지사항 목록)
              └─ InformationBoard (정보광장 목록)
```

### 주요 특징

- ✅ **탭 전환**: 공지사항과 정보광장 탭을 전환할 수 있음
- ✅ **지연 로딩**: React.lazy를 사용하여 필요한 탭만 로드
- ✅ **상태 보존**: 한 번 로드된 탭은 언마운트되지 않아 스크롤 위치 등 상태 유지
- ✅ **동적 더보기 버튼**: 현재 활성화된 탭에 따라 더보기 버튼이 해당 탭의 전체 목록 페이지로 이동

---

## 컴포넌트 계층 구조

```
Board (최상위)
│
├─ LazyTabs (탭 관리 + 콘텐츠 렌더링)
│  │
│  ├─ Tabs (탭 UI 컴포넌트)
│  │  ├─ 제목 영역 (title)
│  │  ├─ 탭 버튼들 (items)
│  │  └─ 더보기 버튼 (onPressMore)
│  │
│  └─ 탭 콘텐츠 영역
│     ├─ NoticeBoard (공지사항 목록 - 탭 콘텐츠)
│     └─ InformationBoard (정보광장 목록 - 탭 콘텐츠)
│
└─ 전체 목록 페이지들 (더보기 버튼 클릭 시 이동)
   ├─ NoticeBoardFull (공지사항 전체 목록)
   └─ InformationBoardFull (정보광장 전체 목록)
```

---

## 각 컴포넌트 상세 설명

### 1. Board 컴포넌트 (`src/components/Board.js`)

**역할**: 게시판 섹션의 최상위 컴포넌트로, 탭 목록을 정의하고 LazyTabs에 전달합니다.

#### 주요 코드 구조

```javascript
export default function Board({ onPressMore }) {
  const navigation = useNavigation();

  // 탭 목록 정의
  const tabs = [
    {
      key: 'noticeBoard',           // 탭의 고유 식별자
      label: '공지사항',            // 탭에 표시될 텍스트
      component: NoticeBoard,        // 탭이 활성화될 때 보여줄 컴포넌트
      onPressMore: () => {          // 더보기 버튼 클릭 시 실행될 함수
        navigation.navigate('NoticeBoardFull');
      },
    },
    {
      key: 'informationBoard',
      label: '정보광장',
      component: InformationBoard,
      onPressMore: () => {
        navigation.navigate('InformationBoardFull');
      },
    },
  ];

  return (
    <LazyTabs
      tabs={tabs}                    // 탭 목록 전달
      initialActiveKey={tabs[0]?.key} // 초기 활성 탭 (첫 번째 탭)
      suspenseFallback={...}         // 로딩 중 표시될 UI
      tabsProps={{
        title: '게시판',            // 탭 영역 왼쪽에 표시될 제목
        moreLabel: <RemixIcon ... /> // 더보기 버튼 아이콘
      }}
    />
  );
}
```

#### 핵심 포인트

1. **탭 정의**: 각 탭은 `key`, `label`, `component`, `onPressMore` 속성을 가집니다.
2. **네비게이션**: `useNavigation` 훅을 사용하여 전체 목록 페이지로 이동합니다.
3. **더보기 동작**: 각 탭의 `onPressMore`는 해당 탭의 전체 목록 페이지로 이동하는 함수입니다.

---

### 2. LazyTabs 컴포넌트 (`src/components/tabs/LazyTabs.js`)

**역할**: 탭 UI와 콘텐츠를 함께 관리하는 범용 컴포넌트입니다. 지연 로딩과 상태 보존을 담당합니다.

#### 주요 기능

##### 2-1. 상태 관리

```javascript
// 현재 활성화된 탭의 키
const [activeKey, setActiveKey] = useState(derivedInitialKey);

// 한 번이라도 마운트된 탭들의 키를 추적하는 Set
// 이렇게 하면 탭을 전환해도 이전 탭이 언마운트되지 않아 상태가 보존됨
const [mountedKeys, setMountedKeys] = useState(() =>
  derivedInitialKey ? new Set([derivedInitialKey]) : new Set()
);
```

**왜 `mountedKeys`를 사용하나요?**
- 사용자가 탭을 전환했다가 다시 돌아왔을 때, 스크롤 위치나 입력한 내용이 유지되어야 합니다.
- `mountedKeys`에 포함된 탭은 DOM에서 제거되지 않고 `display: none`으로만 숨겨집니다.

##### 2-2. 활성 탭 찾기

```javascript
// 현재 활성화된 탭 객체를 찾습니다
// 이 탭의 onPressMore가 더보기 버튼에 전달됩니다
const activeTab = useMemo(
  () => tabs.find((tab) => tab.key === activeKey),
  [tabs, activeKey]
);
```

**왜 필요한가요?**
- 더보기 버튼은 하나뿐이지만, 현재 활성화된 탭에 따라 다른 페이지로 이동해야 합니다.
- 예: 공지사항 탭이 활성화되면 → `NoticeBoardFull`로 이동
- 예: 정보광장 탭이 활성화되면 → `InformationBoardFull`로 이동

##### 2-3. 탭 콘텐츠 렌더링

```javascript
{tabs.map((tab) => {
  // 아직 마운트되지 않은 탭은 렌더링하지 않음
  if (!mountedKeys.has(tab.key)) {
    return null;
  }

  const ScreenComponent = tab.component;
  const isActive = tab.key === activeKey;

  return (
    <View
      key={tab.key}
      style={[
        styles.tabPane,
        isActive ? styles.tabPaneVisible : styles.tabPaneHidden,
      ]}
      collapsable={false}
    >
      {ScreenComponent ? (
        <React.Suspense fallback={fallbackNode}>
          <ScreenComponent />
        </React.Suspense>
      ) : null}
    </View>
  );
})}
```

**동작 방식**:
1. `mountedKeys`에 포함된 탭만 렌더링합니다.
2. 활성 탭은 `display: flex`, 비활성 탭은 `display: none`으로 표시/숨김을 처리합니다.
3. `React.Suspense`로 지연 로딩을 처리합니다.

##### 2-4. Tabs 컴포넌트에 props 전달

```javascript
<Tabs
  items={tabItems}                    // 탭 버튼 목록 (key, label만)
  activeKey={activeKey}               // 현재 활성 탭 키
  onChange={handleTabChange}          // 탭 변경 핸들러
  onPressMore={activeTab?.onPressMore} // 활성 탭의 더보기 핸들러
  moreLabel={activeTab?.moreLabel ?? tabsProps?.moreLabel} // 더보기 버튼 라벨
  {...tabsProps}                      // 기타 props (title 등)
/>
```

**핵심 포인트**:
- `activeTab?.onPressMore`: 현재 활성화된 탭의 더보기 핸들러를 전달합니다.
- 탭이 변경되면 자동으로 더보기 버튼의 동작도 변경됩니다.

---

### 3. Tabs 컴포넌트 (`src/components/tabs/Tabs.js`)

**역할**: 탭 UI를 렌더링하는 순수 UI 컴포넌트입니다.

#### 레이아웃 구조

```
[제목] [탭 바........] [더보기]
 └─ title    └─ items    └─ onPressMore
```

#### 주요 코드

```javascript
export default function Tabs({
  items,           // [{ key, label }] 형태의 탭 목록
  activeKey,       // 현재 활성 탭 키
  onChange,        // 탭 클릭 시 호출될 함수
  title,           // 왼쪽 제목 (선택)
  onPressMore,     // 더보기 버튼 클릭 핸들러
  moreLabel,       // 더보기 버튼 라벨 (문자열 또는 ReactNode)
  ...
}) {
  return (
    <View style={styles.inlineContainer}>
      {/* 제목 영역 */}
      {title && <Text>{title}</Text>}
      
      {/* 탭 바 */}
      <View style={styles.tabBarBase}>
        {items.map((item) => {
          const isActive = item.key === activeKey;
          return (
            <Pressable
              style={[styles.tabItem, isActive && styles.tabItemActive]}
              onPress={() => onChange?.(item.key)}
            >
              <Text>{item.label}</Text>
            </Pressable>
          );
        })}
      </View>
      
      {/* 더보기 버튼 */}
      {onPressMore && (
        <Pressable onPress={onPressMore}>
          {typeof moreLabel === 'string' ? (
            <Text>{moreLabel}</Text>
          ) : (
            moreLabel
          )}
        </Pressable>
      )}
    </View>
  );
}
```

#### 스타일 특징

- **활성 탭**: 배경색이 변경되고 그림자가 추가됩니다.
- **비활성 탭**: 회색 배경에 투명한 텍스트입니다.
- **더보기 버튼**: 탭 바 오른쪽에 위치하며, 아이콘 또는 텍스트를 표시할 수 있습니다.

---

### 4. NoticeBoard / InformationBoard 컴포넌트

**역할**: 각 탭의 콘텐츠로, 게시글 목록을 표시합니다.

#### NoticeBoard (`src/screens/board/NoticeBoard.js`)

```javascript
export default function NoticeBoard() {
  const navigation = useNavigation();
  const displayedPosts = DUMMY_NOTICE_POSTS;

  const renderItem = ({ item }) => {
    return (
      <Pressable
        onPress={() => {
          navigation.navigate('NoticeBoardDetail', { postId: item.id });
        }}
      >
        <View>
          <Text>{item.title}</Text>
          <Text>{item.date}</Text>
        </View>
      </Pressable>
    );
  };

  return (
    <FlatList
      data={displayedPosts}
      renderItem={renderItem}
      style={styles.flatList}  // height: 290 (제한된 높이)
      nestedScrollEnabled      // 중첩 스크롤 허용
    />
  );
}
```

**특징**:
- 높이가 290px로 제한되어 있습니다 (홈 화면에서 일부만 보여주기 위함).
- 게시글 클릭 시 상세 페이지로 이동합니다.
- `nestedScrollEnabled`로 부모 스크롤과 충돌하지 않습니다.

#### InformationBoard (`src/screens/board/InformationBoard.js`)

NoticeBoard와 동일한 구조이지만, `DUMMY_INFORMATION_POSTS` 데이터를 사용하고 `InformationBoardDetail`로 이동합니다.

---

### 5. NoticeBoardFull / InformationBoardFull 컴포넌트

**역할**: 더보기 버튼 클릭 시 이동하는 전체 목록 페이지입니다.

#### NoticeBoardFull (`src/screens/board/NoticeBoardFull.js`)

```javascript
export default function NoticeBoardFull() {
  const navigation = useNavigation();
  const displayedPosts = DUMMY_NOTICE_POSTS;

  return (
    <View style={styles.container}>
      {/* 헤더: 뒤로가기 버튼 + 제목 */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <RemixIcon name="arrow-left-line" />
        </Pressable>
        <Text>공지사항</Text>
      </View>

      {/* 전체 목록 */}
      <FlatList
        data={displayedPosts}
        renderItem={renderItem}
        style={styles.flatList}  // flex: 1 (전체 화면)
      />
    </View>
  );
}
```

**NoticeBoard와의 차이점**:
- 높이 제한이 없고 전체 화면을 사용합니다 (`flex: 1`).
- 상단에 헤더(뒤로가기 버튼 + 제목)가 있습니다.
- 전체 게시글 목록을 스크롤하여 볼 수 있습니다.

---

## 데이터 흐름

### 1. 초기 렌더링

```
1. Board 컴포넌트 마운트
   ↓
2. tabs 배열 정의 (공지사항, 정보광장)
   ↓
3. LazyTabs에 tabs 전달
   ↓
4. LazyTabs가 첫 번째 탭(공지사항)을 활성화
   ↓
5. Tabs 컴포넌트에 탭 UI 렌더링 요청
   ↓
6. NoticeBoard 컴포넌트 로드 및 렌더링
```

### 2. 탭 전환

```
1. 사용자가 "정보광장" 탭 클릭
   ↓
2. Tabs의 onChange 호출
   ↓
3. LazyTabs의 handleTabChange 실행
   ↓
4. activeKey를 'informationBoard'로 변경
   ↓
5. mountedKeys에 'informationBoard' 추가 (아직 없었다면)
   ↓
6. activeTab을 'informationBoard' 탭으로 업데이트
   ↓
7. Tabs의 onPressMore를 InformationBoard의 onPressMore로 변경
   ↓
8. InformationBoard 컴포넌트 렌더링 (이미 마운트되어 있으면 재사용)
```

### 3. 더보기 버튼 클릭

```
1. 사용자가 더보기 버튼 클릭
   ↓
2. Tabs의 onPressMore 실행
   ↓
3. activeTab.onPressMore 실행 (현재 활성 탭의 핸들러)
   ↓
4. navigation.navigate() 호출
   ↓
5. NoticeBoardFull 또는 InformationBoardFull 페이지로 이동
```

---

## 주요 기능 설명

### 1. 지연 로딩 (Lazy Loading)

**목적**: 성능 최적화를 위해 필요한 탭만 로드합니다.

**구현 방식**:
```javascript
// LazyTabs.js
{ScreenComponent ? (
  <React.Suspense fallback={fallbackNode}>
    <ScreenComponent />
  </React.Suspense>
) : null}
```

**동작**:
- 첫 번째 탭만 초기에 로드됩니다.
- 다른 탭을 클릭하면 그때 해당 컴포넌트가 로드됩니다.
- 로딩 중에는 `suspenseFallback`이 표시됩니다.

### 2. 상태 보존 (State Preservation)

**목적**: 탭을 전환했다가 돌아와도 스크롤 위치나 입력 내용이 유지되어야 합니다.

**구현 방식**:
```javascript
// mountedKeys에 포함된 탭은 언마운트하지 않음
const [mountedKeys, setMountedKeys] = useState(() =>
  derivedInitialKey ? new Set([derivedInitialKey]) : new Set()
);

// 탭 전환 시 mountedKeys에 추가
useEffect(() => {
  if (!activeKey) return;
  setMountedKeys((prev) => {
    if (prev.has(activeKey)) {
      return prev; // 이미 마운트된 탭이면 변경 없음
    }
    return new Set([...prev, activeKey]); // 새 탭 추가
  });
}, [activeKey]);

// 렌더링 시 mountedKeys에 포함된 탭만 렌더링
{tabs.map((tab) => {
  if (!mountedKeys.has(tab.key)) {
    return null; // 아직 마운트되지 않은 탭은 렌더링하지 않음
  }
  // ...
})}
```

**동작**:
- 탭을 처음 클릭하면 `mountedKeys`에 추가됩니다.
- 이후 해당 탭은 DOM에서 제거되지 않고 `display: none`으로만 숨겨집니다.
- 다시 해당 탭을 클릭하면 즉시 표시됩니다 (재로딩 불필요).

### 3. 동적 더보기 버튼

**목적**: 하나의 더보기 버튼이 현재 활성화된 탭에 따라 다른 페이지로 이동해야 합니다.

**구현 방식**:
```javascript
// LazyTabs.js
const activeTab = useMemo(
  () => tabs.find((tab) => tab.key === activeKey),
  [tabs, activeKey]
);

<Tabs
  onPressMore={activeTab?.onPressMore}  // 활성 탭의 핸들러 전달
  moreLabel={activeTab?.moreLabel ?? tabsProps?.moreLabel}
  ...
/>
```

**동작**:
- 공지사항 탭이 활성화되면 → `NoticeBoardFull`로 이동
- 정보광장 탭이 활성화되면 → `InformationBoardFull`로 이동
- 탭을 전환하면 더보기 버튼의 동작이 자동으로 변경됩니다.

---

## 실제 사용 예시

### 예시 1: 새로운 탭 추가하기

만약 "자유게시판" 탭을 추가하고 싶다면:

```javascript
// Board.js
const tabs = [
  {
    key: 'noticeBoard',
    label: '공지사항',
    component: NoticeBoard,
    onPressMore: () => {
      navigation.navigate('NoticeBoardFull');
    },
  },
  {
    key: 'informationBoard',
    label: '정보광장',
    component: InformationBoard,
    onPressMore: () => {
      navigation.navigate('InformationBoardFull');
    },
  },
  // 새 탭 추가
  {
    key: 'freeBoard',
    label: '자유게시판',
    component: FreeBoard,  // 새 컴포넌트 필요
    onPressMore: () => {
      navigation.navigate('FreeBoardFull');  // 새 페이지 필요
    },
  },
];
```

그리고 다음 파일들을 생성해야 합니다:
- `src/screens/board/FreeBoard.js` (탭 콘텐츠)
- `src/screens/board/FreeBoardFull.js` (전체 목록 페이지)
- `src/navigation/RootNavigator.js`에 `FreeBoardFull` 화면 등록

### 예시 2: 더보기 버튼 커스터마이징

각 탭마다 다른 더보기 아이콘을 사용하고 싶다면:

```javascript
// Board.js
const tabs = [
  {
    key: 'noticeBoard',
    label: '공지사항',
    component: NoticeBoard,
    onPressMore: () => {
      navigation.navigate('NoticeBoardFull');
    },
    moreLabel: <RemixIcon name="arrow-right-line" size={20} />,  // 탭별 아이콘
  },
  {
    key: 'informationBoard',
    label: '정보광장',
    component: InformationBoard,
    onPressMore: () => {
      navigation.navigate('InformationBoardFull');
    },
    moreLabel: <RemixIcon name="external-link-line" size={20} />,  // 다른 아이콘
  },
];
```

### 예시 3: 탭 변경 시 추가 동작

탭을 변경할 때마다 특정 동작을 실행하고 싶다면:

```javascript
// Board.js
<LazyTabs
  tabs={tabs}
  onTabChange={(nextKey) => {
    console.log(`탭이 ${nextKey}로 변경되었습니다.`);
    // 추가 로직 (예: 분석 이벤트 전송)
  }}
  ...
/>
```

---

## 파일 구조 요약

```
src/
├── components/
│   ├── Board.js                    # 게시판 섹션 최상위 컴포넌트
│   └── tabs/
│       ├── LazyTabs.js             # 탭 관리 + 콘텐츠 렌더링
│       └── Tabs.js                 # 탭 UI 컴포넌트
│
├── screens/
│   └── board/
│       ├── NoticeBoard.js          # 공지사항 목록 (탭 콘텐츠)
│       ├── NoticeBoardFull.js      # 공지사항 전체 목록 페이지
│       ├── NoticeBoardDetail.js    # 공지사항 상세 페이지
│       ├── InformationBoard.js     # 정보광장 목록 (탭 콘텐츠)
│       ├── InformationBoardFull.js # 정보광장 전체 목록 페이지
│       └── InformationBoardDetail.js # 정보광장 상세 페이지
│
└── navigation/
    └── RootNavigator.js            # 네비게이션 설정 (전체 목록 페이지 등록)
```

---

## 핵심 개념 정리

### 1. 컴포넌트 역할 분리

- **Board**: 탭 목록 정의 및 설정
- **LazyTabs**: 탭 상태 관리 및 콘텐츠 렌더링
- **Tabs**: 탭 UI만 담당 (순수 UI 컴포넌트)
- **NoticeBoard/InformationBoard**: 각 탭의 콘텐츠
- **NoticeBoardFull/InformationBoardFull**: 전체 목록 페이지

### 2. 상태 관리 전략

- `activeKey`: 현재 활성화된 탭
- `mountedKeys`: 한 번이라도 마운트된 탭들 (상태 보존용)
- `activeTab`: 현재 활성 탭 객체 (더보기 버튼 동작 결정용)

### 3. 데이터 흐름

1. Board → LazyTabs → Tabs (탭 UI)
2. Board → LazyTabs → 탭 콘텐츠 (NoticeBoard/InformationBoard)
3. 더보기 버튼 → activeTab.onPressMore → 네비게이션

---

## 자주 묻는 질문 (FAQ)

### Q1: 탭을 추가하려면 어디를 수정해야 하나요?

**A**: `Board.js`의 `tabs` 배열에 새 항목을 추가하고, 해당 컴포넌트와 전체 목록 페이지를 생성한 후 네비게이션에 등록하면 됩니다.

### Q2: 탭 콘텐츠의 높이를 변경하려면?

**A**: `NoticeBoard.js`와 `InformationBoard.js`의 `styles.flatList`에서 `height` 값을 수정하면 됩니다.

### Q3: 더보기 버튼이 동작하지 않아요.

**A**: 다음을 확인하세요:
1. `Board.js`의 각 탭에 `onPressMore`가 정의되어 있는지
2. `RootNavigator.js`에 해당 전체 목록 페이지가 등록되어 있는지
3. 네비게이션 화면 이름이 정확한지

### Q4: 탭 전환 시 이전 탭의 상태가 사라져요.

**A**: `LazyTabs.js`의 `mountedKeys` 로직이 제대로 동작하는지 확인하세요. 탭이 `mountedKeys`에 포함되면 언마운트되지 않아야 합니다.

---

## 마무리

이 가이드를 통해 Board 컴포넌트의 전체 구조와 동작 방식을 이해하셨을 것입니다. 추가 질문이나 개선 사항이 있으면 언제든지 문의하세요!

**핵심 요약**:
- Board는 탭 목록을 정의하고 LazyTabs에 전달합니다.
- LazyTabs는 탭 상태를 관리하고 콘텐츠를 렌더링합니다.
- Tabs는 탭 UI만 담당하는 순수 UI 컴포넌트입니다.
- 더보기 버튼은 활성 탭에 따라 동적으로 동작합니다.

