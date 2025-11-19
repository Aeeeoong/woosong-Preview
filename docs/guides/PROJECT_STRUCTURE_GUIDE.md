# 프로젝트 구조 가이드 (신입 개발자용)

이 문서는 프로젝트의 구조를 이해하고, 새로운 화면이나 컴포넌트를 추가하는 방법을 설명합니다.

## 📋 목차

1. [프로젝트 구조 개요](#프로젝트-구조-개요)
2. [핵심 개념 이해](#핵심-개념-이해)
3. [폴더 구조 상세 설명](#폴더-구조-상세-설명)
4. [새로운 화면 추가하기](#새로운-화면-추가하기)
5. [새로운 재사용 컴포넌트 추가하기](#새로운-재사용-컴포넌트-추가하기)
6. [실제 사용 예시](#실제-사용-예시)
7. [자주 묻는 질문](#자주-묻는-질문)

---

## 프로젝트 구조 개요

이 프로젝트는 **Expo Router**를 사용한 파일 기반 라우팅 시스템을 사용합니다.

```
woosong-Preview/
├── app/                    # Expo Router 화면들 (라우팅)
│   ├── _layout.js          # 루트 레이아웃
│   ├── (tabs)/             # 하단 탭 네비게이션 그룹
│   ├── board/              # 게시판 화면들
│   ├── notifications/      # 알림 화면들
│   └── ...
│
├── src/                    # 소스 코드
│   ├── components/         # 재사용 가능한 컴포넌트들
│   ├── context/            # React Context
│   ├── hooks/              # Custom Hooks
│   ├── data/               # 더미 데이터
│   └── styles/             # 전역 스타일
│
└── archive/                # 사용하지 않는 파일들
```

---

## 핵심 개념 이해

### 1. Expo Router (파일 기반 라우팅)

**`app/` 폴더**에 있는 파일들은 **자동으로 URL 경로가 생성**됩니다.

- `app/index.js` → `/` (루트 경로)
- `app/(tabs)/index.js` → `/` (탭 그룹 내)
- `app/board/notice/full.js` → `/board/notice/full`
- `app/board/information/[id].js` → `/board/information/123` (동적 라우트)

**특징:**
- ✅ URL로 직접 접근 가능
- ✅ 브라우저 뒤로가기 지원
- ✅ 딥링크 지원
- ✅ 파일 위치 = URL 경로

### 2. 재사용 컴포넌트

**`src/components/` 폴더**에 있는 컴포넌트들은 **여러 화면에서 재사용**됩니다.

**특징:**
- ✅ URL이 없음 (라우팅과 무관)
- ✅ 여러 화면에서 import해서 사용
- ✅ UI 로직만 담당
- ✅ props로 데이터를 받음

### 3. 두 가지의 차이점

| 구분 | Expo Router 화면 (`app/`) | 재사용 컴포넌트 (`src/components/`) |
|------|---------------------------|-------------------------------------|
| **위치** | `app/` 폴더 | `src/components/` 폴더 |
| **URL** | 자동 생성됨 | 없음 |
| **용도** | 전체 화면 (페이지) | UI 조각 |
| **접근** | `router.push('/path')` | `import Component from '@components/Component'` |
| **예시** | 게시판 상세 화면 | 버튼, 카드, 리스트 아이템 |

---

## 폴더 구조 상세 설명

### `app/` 폴더 - Expo Router 화면들

```
app/
├── _layout.js              # 루트 레이아웃 (모든 화면에 적용)
├── index.js                # 진입점 (리다이렉트 등)
│
├── (tabs)/                 # 하단 탭 네비게이션 그룹
│   ├── _layout.js          # 탭 레이아웃
│   ├── index.js            # 홈 탭 (/)
│   ├── study.js            # 문서 탭 (/study)
│   └── profile.js          # 프로필 탭 (/profile)
│
├── board/                  # 게시판 관련 화면들
│   ├── _layout.js          # 게시판 레이아웃
│   ├── notice/             # 공지사항
│   │   ├── [id].js        # 상세 화면 (/board/notice/123)
│   │   └── full.js         # 전체 목록 (/board/notice/full)
│   └── information/       # 정보광장
│       ├── [id].js        # 상세 화면 (/board/information/123)
│       └── full.js         # 전체 목록 (/board/information/full)
│
└── notifications/          # 알림 화면들
    ├── notice.js           # 공지 메시지 (/notifications/notice)
    ├── alert.js            # 알림 메시지 (/notifications/alert)
    └── sent.js             # 보낸 메시지 (/notifications/sent)
```

**특수 폴더 이름:**
- `(tabs)`: 괄호로 감싸면 URL에 포함되지 않음 (그룹화만)
- `[id].js`: 동적 라우트 (파라미터)
- `_layout.js`: 레이아웃 파일 (자식 화면들에 공통 적용)

### `src/components/` 폴더 - 재사용 컴포넌트들

```
src/components/
├── Board.js                # 홈 화면 게시판 섹션
├── Header.js                # 헤더 컴포넌트
├── Notification.js          # 알림 Drawer 컴포넌트
├── Search.js                # 검색 컴포넌트
│
├── boardItems/             # 게시판 관련 재사용 컴포넌트
│   ├── BoardList.js        # 공통 게시판 목록
│   ├── NoticeBoard.js      # 공지사항 목록 (BoardList 사용)
│   └── InformationBoard.js # 정보광장 목록 (BoardList 사용)
│
└── tabs/                    # 탭 관련 컴포넌트
    ├── LazyTabs.js         # 지연 로딩 탭 컴포넌트
    └── Tabs.js             # 기본 탭 UI
```

---

## 새로운 화면 추가하기

### 시나리오 1: 새로운 게시판 화면 추가

**예시:** "자유게시판" 화면 추가

#### 1단계: 폴더 및 파일 생성

```
app/
└── board/
    └── free/               # 새 폴더 생성
        ├── [id].js        # 상세 화면
        └── full.js         # 전체 목록 화면
```

#### 2단계: 화면 파일 작성

**`app/board/free/full.js`**
```jsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import SafeAreaWrapper from '@components/SafeAreaWrapper';

export default function FreeBoardFullScreen() {
  const router = useRouter();

  return (
    <SafeAreaWrapper>
      <View style={styles.container}>
        <Text>자유게시판 전체 목록</Text>
        {/* 여기에 목록 UI 구현 */}
      </View>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
```

**`app/board/free/[id].js`**
```jsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import SafeAreaWrapper from '@components/SafeAreaWrapper';

export default function FreeBoardDetailScreen() {
  const { id } = useLocalSearchParams(); // URL 파라미터 가져오기

  return (
    <SafeAreaWrapper>
      <View style={styles.container}>
        <Text>자유게시판 상세 - ID: {id}</Text>
        {/* 여기에 상세 UI 구현 */}
      </View>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
```

#### 3단계: 다른 화면에서 이동하기

```jsx
import { useRouter } from 'expo-router';

const router = useRouter();

// 전체 목록으로 이동
router.push('/board/free/full');

// 상세 화면으로 이동
router.push({
  pathname: '/board/free/[id]',
  params: { id: '123' },
});
```

### 시나리오 2: 새로운 탭 추가

**예시:** "설정" 탭 추가

#### 1단계: 탭 화면 파일 생성

**`app/(tabs)/settings.js`**
```jsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SafeAreaWrapper from '@components/SafeAreaWrapper';

export default function SettingsScreen() {
  return (
    <SafeAreaWrapper>
      <View style={styles.container}>
        <Text>설정 화면</Text>
      </View>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
```

#### 2단계: 탭 레이아웃에 등록

**`app/(tabs)/_layout.js`** 수정
```jsx
<Tabs
  screenOptions={({ route }) => ({
    // ... 기존 설정
    tabBarIcon: ({ focused, color, size }) => {
      let iconName = {
        index: focused ? 'home' : 'home-outline',
        study: focused ? 'book' : 'book-outline',
        profile: focused ? 'person' : 'person-outline',
        settings: focused ? 'settings' : 'settings-outline', // 추가
      }[route.name];

      return <Ionicons name={iconName} size={size} color={color} />;
    },
  })}
>
  <Tabs.Screen name="index" options={{ title: '홈' }} />
  <Tabs.Screen name="study" options={{ title: '문서' }} />
  <Tabs.Screen name="profile" options={{ title: '프로필' }} />
  <Tabs.Screen name="settings" options={{ title: '설정' }} /> {/* 추가 */}
</Tabs>
```

---

## 새로운 재사용 컴포넌트 추가하기

### 시나리오: 새로운 카드 컴포넌트 추가

#### 1단계: 컴포넌트 파일 생성

**`src/components/Card.js`**
```jsx
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { palette } from '../styles/globalStyles';

/**
 * 재사용 가능한 카드 컴포넌트
 * 
 * @param {string} title - 카드 제목
 * @param {string} description - 카드 설명
 * @param {Function} onPress - 클릭 핸들러
 */
export default function Card({ title, description, onPress }) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      android_ripple={{ color: '#f0f0f0' }}
    >
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: palette.textPrimary,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: palette.textSecondary,
  },
});
```

#### 2단계: 다른 컴포넌트나 화면에서 사용

**`app/(tabs)/index.js`에서 사용**
```jsx
import Card from '@components/Card';

export default function HomeScreen() {
  return (
    <View>
      <Card
        title="공지사항"
        description="새로운 공지사항이 있습니다"
        onPress={() => {
          router.push('/board/notice/full');
        }}
      />
    </View>
  );
}
```

---

## 실제 사용 예시

### 예시 1: Board 컴포넌트 (재사용 컴포넌트)

**`src/components/Board.js`**
```jsx
import { useRouter } from 'expo-router';  // ← expo-router 사용
import LazyTabs from './tabs/LazyTabs';    // ← 재사용 컴포넌트 사용
import NoticeBoard from './boardItems/NoticeBoard';  // ← 재사용 컴포넌트 사용

export default function Board() {
  const router = useRouter();  // ← 네비게이션을 위해 사용

  const tabs = [
    {
      component: NoticeBoard,  // ← 재사용 컴포넌트
      onPressMore: () => {
        router.push('/board/notice/full');  // ← expo-router로 화면 이동
      },
    },
  ];

  return <LazyTabs tabs={tabs} />;  // ← 재사용 컴포넌트 사용
}
```

**사용 위치:** `app/(tabs)/index.js` (홈 화면)
```jsx
import Board from '@components/Board';  // ← 재사용 컴포넌트 import

export default function HomeScreen() {
  return (
    <View>
      <Board />  {/* ← 재사용 컴포넌트 사용 */}
    </View>
  );
}
```

### 예시 2: Notification 컴포넌트 (재사용 컴포넌트)

**`src/components/Notification.js`**
```jsx
// Drawer 내부에서만 사용되는 컴포넌트들을 lazy import
const NoticeMessageScreen = React.lazy(() => import('./notifications/NoticeMessageScreen'));
const NotificationMessageScreen = React.lazy(() => import('./notifications/NotificationMessageScreen'));

export default function Notification() {
  const tabs = [
    {
      component: NoticeMessageScreen,  // ← expo-router 화면을 컴포넌트로 사용
    },
  ];

  return <LazyTabs tabs={tabs} />;
}
```

**사용 위치:** `src/components/Header.js`
```jsx
import Notification from './Notification';  // ← 재사용 컴포넌트 import

export default function Header() {
  return (
    <View>
      <Notification />  {/* ← 재사용 컴포넌트 사용 */}
    </View>
  );
}
```

### 예시 3: 게시판 상세 화면 (Expo Router 화면)

**`app/board/notice/[id].js`**
```jsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import BoardList from '@components/boardItems/BoardList';  // ← 재사용 컴포넌트 사용

export default function NoticeDetailScreen() {
  const { id } = useLocalSearchParams();  // ← URL 파라미터 가져오기
  const router = useRouter();

  return (
    <View>
      <Text>게시글 ID: {id}</Text>
      <BoardList data={data} routePath="/board/notice/[id]" />  {/* ← 재사용 컴포넌트 사용 */}
    </View>
  );
}
```

---

## 자주 묻는 질문

### Q1: 화면을 추가할 때 `app/`에 넣어야 하나요, `src/components/`에 넣어야 하나요?

**A:** 다음 기준으로 판단하세요:

- **`app/`에 추가:** 
  - ✅ URL로 직접 접근해야 하는 경우
  - ✅ 전체 화면(페이지)인 경우
  - ✅ 브라우저 뒤로가기가 필요한 경우
  - ✅ 딥링크로 접근해야 하는 경우

- **`src/components/`에 추가:**
  - ✅ 여러 화면에서 재사용하는 경우
  - ✅ UI 조각인 경우
  - ✅ URL이 필요 없는 경우

**예시:**
- 게시판 상세 화면 → `app/board/notice/[id].js` ✅
- 게시판 목록 아이템 → `src/components/boardItems/BoardList.js` ✅

### Q2: `LazyTabs`는 expo-router를 사용하나요?

**A:** 아니요. `LazyTabs`는 순수 UI 컴포넌트입니다.

- `LazyTabs` 자체는 expo-router를 사용하지 않음
- `LazyTabs`를 사용하는 곳(예: `Board.js`)에서 expo-router를 사용
- `LazyTabs`는 탭 UI만 관리하고, 네비게이션은 사용하는 쪽에서 처리

### Q3: 재사용 컴포넌트에서 expo-router를 사용할 수 있나요?

**A:** 네, 가능합니다. 하지만 주의가 필요합니다.

**좋은 예:**
```jsx
// src/components/Board.js
import { useRouter } from 'expo-router';

export default function Board() {
  const router = useRouter();  // ✅ OK: 네비게이션을 위해 사용
  // ...
}
```

**나쁜 예:**
```jsx
// src/components/Button.js
import { useRouter } from 'expo-router';

export default function Button() {
  const router = useRouter();
  // ❌ 나쁨: Button은 순수 UI 컴포넌트여야 함
  // 네비게이션 로직은 사용하는 쪽에서 처리해야 함
}
```

**원칙:** 재사용 컴포넌트는 가능한 한 순수하게 유지하고, 네비게이션은 props로 받는 것이 좋습니다.

### Q4: `(tabs)` 폴더의 괄호는 무엇인가요?

**A:** Expo Router의 그룹화 문법입니다.

- `(tabs)`: URL에 포함되지 않음 (그룹화만)
- 실제 URL: `/`, `/study`, `/profile` (괄호 없음)
- 용도: 여러 화면을 하나의 레이아웃으로 묶을 때 사용

### Q5: 동적 라우트 `[id].js`는 어떻게 사용하나요?

**A:** 파일 이름을 `[id].js`로 만들면 동적 파라미터를 받을 수 있습니다.

```jsx
// app/board/notice/[id].js
import { useLocalSearchParams } from 'expo-router';

export default function DetailScreen() {
  const { id } = useLocalSearchParams();  // URL에서 id 가져오기
  // /board/notice/123 → id = "123"
}
```

### Q6: 새로운 화면을 추가했는데 보이지 않아요.

**체크리스트:**
1. ✅ 파일이 `app/` 폴더에 있는가?
2. ✅ 파일 이름이 올바른가? (대소문자 주의)
3. ✅ `export default`로 내보냈는가?
4. ✅ Metro bundler를 재시작했는가? (`npm start` 또는 `expo start`)

---

## 요약

### 핵심 원칙

1. **화면(페이지) = `app/` 폴더**
   - URL이 필요할 때
   - 전체 화면일 때

2. **재사용 컴포넌트 = `src/components/` 폴더**
   - 여러 곳에서 사용할 때
   - UI 조각일 때

3. **네비게이션 = expo-router**
   - `useRouter()`로 화면 이동
   - `router.push('/path')` 사용

4. **재사용 = import**
   - `import Component from '@components/Component'`
   - 여러 화면에서 사용

### 빠른 참조

| 하고 싶은 것 | 위치 | 예시 |
|-------------|------|------|
| 새로운 화면 추가 | `app/` | `app/board/free/full.js` |
| 재사용 컴포넌트 추가 | `src/components/` | `src/components/Card.js` |
| 화면 이동 | `useRouter()` | `router.push('/path')` |
| 컴포넌트 사용 | `import` | `import Card from '@components/Card'` |

---

**추가 질문이 있으면 팀에 문의하세요!** 🚀

