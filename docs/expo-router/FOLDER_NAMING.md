# Expo Router 폴더명 규칙

## 괄호 `()` - 그룹 라우트 (Route Groups)

### 의미: URL에 포함되지 않는 조직화 폴더

Next.js와 동일한 방식입니다!

```
app/(auth)/login.js    → URL: /login (괄호는 URL에 포함 안 됨)
app/(tabs)/index.js    → URL: / (괄호는 URL에 포함 안 됨)
```

### 현재 프로젝트 예시

```
app/
├── (auth)/          ← 그룹 라우트 (URL에 포함 안 됨)
│   ├── _layout.js
│   └── login.js     → URL: /login
│
└── (tabs)/          ← 그룹 라우트 (URL에 포함 안 됨)
    ├── _layout.js
    ├── index.js     → URL: /
    ├── study.js     → URL: /study
    └── profile.js   → URL: /profile
```

### 왜 사용하나요?

1. **구조화**: 관련 화면들을 그룹화
2. **레이아웃 분리**: 각 그룹에 다른 레이아웃 적용
3. **URL 깔끔하게**: 괄호는 URL에 포함되지 않음

### 비교

#### ❌ 괄호 없이 사용하면
```
app/
├── auth/
│   └── login.js     → URL: /auth/login (auth가 URL에 포함됨)
└── tabs/
    └── index.js     → URL: /tabs (tabs가 URL에 포함됨)
```

#### ✅ 괄호 사용하면
```
app/
├── (auth)/
│   └── login.js     → URL: /login (깔끔!)
└── (tabs)/
    └── index.js     → URL: / (깔끔!)
```

## 특수 폴더명 규칙

### 1. `_layout.js` - 레이아웃 파일

**의미:** 해당 폴더의 모든 하위 화면에 공통 레이아웃 적용

```
app/
├── _layout.js           ← 루트 레이아웃 (모든 화면에 적용)
├── (auth)/
│   └── _layout.js       ← 인증 그룹 레이아웃
└── (tabs)/
    └── _layout.js       ← 탭 그룹 레이아웃
```

**특징:**
- `_`로 시작 → URL에 포함되지 않음
- 해당 폴더의 모든 파일에 자동 적용

### 2. `index.js` - 기본 페이지

**의미:** 해당 폴더의 루트 경로

```
app/
├── index.js             → URL: /
└── (tabs)/
    └── index.js         → URL: / (tabs 그룹의 기본 페이지)
```

**특징:**
- 폴더의 기본 페이지
- URL이 폴더 경로와 동일

### 3. `[id].js` - 동적 라우트

**의미:** 동적 파라미터를 받는 라우트

```
app/
└── board/
    └── information/
        └── [id].js      → URL: /board/information/123
                          → URL: /board/information/456
```

**사용법:**
```javascript
// app/board/information/[id].js
import { useLocalSearchParams } from 'expo-router';

export default function DetailScreen() {
  const { id } = useLocalSearchParams();
  // id = "123" 또는 "456"
  return <Text>ID: {id}</Text>;
}
```

### 4. `[...slug].js` - Catch-all 라우트

**의미:** 모든 경로를 캐치하는 라우트

```
app/
└── docs/
    └── [...slug].js     → URL: /docs/a
                          → URL: /docs/a/b
                          → URL: /docs/a/b/c
```

**사용법:**
```javascript
// app/docs/[...slug].js
import { useLocalSearchParams } from 'expo-router';

export default function DocsScreen() {
  const { slug } = useLocalSearchParams();
  // slug = ["a"] 또는 ["a", "b"] 또는 ["a", "b", "c"]
  return <Text>Path: {slug.join('/')}</Text>;
}
```

### 5. `(folder)` - 그룹 라우트

**의미:** URL에 포함되지 않는 조직화 폴더

```
app/
├── (auth)/              ← 그룹 (URL에 포함 안 됨)
│   └── login.js         → URL: /login
└── (tabs)/              ← 그룹 (URL에 포함 안 됨)
    └── index.js         → URL: /
```

## 현재 프로젝트 구조 분석

### 그룹 라우트 (괄호 사용)

```
app/
├── (auth)/              ← 인증 관련 화면 그룹
│   ├── _layout.js       ← 인증 그룹 레이아웃
│   └── login.js         → URL: /login
│
└── (tabs)/              ← 탭 네비게이션 그룹
    ├── _layout.js       ← 탭 그룹 레이아웃 (Tabs 사용)
    ├── index.js         → URL: /
    ├── study.js         → URL: /study
    └── profile.js       → URL: /profile
```

### 일반 폴더 (URL에 포함됨)

```
app/
├── board/               → URL: /board/...
│   ├── _layout.js
│   └── information/
│       ├── [id].js      → URL: /board/information/123
│       └── full.js      → URL: /board/information/full
│
├── dashboard/           → URL: /dashboard/...
│   ├── _layout.js
│   ├── overview.js      → URL: /dashboard/overview
│   └── alerts.js        → URL: /dashboard/alerts
│
├── students/            → URL: /students/...
│   ├── _layout.js
│   ├── roster.js        → URL: /students/roster
│   └── support.js       → URL: /students/support
│
├── schedule/            → URL: /schedule/...
│   ├── _layout.js
│   ├── calendar.js      → URL: /schedule/calendar
│   └── rooms.js         → URL: /schedule/rooms
│
└── settings/            → URL: /settings/...
    ├── _layout.js
    ├── profile.js       → URL: /settings/profile
    └── notifications.js → URL: /settings/notifications
```

## 비교표

| 폴더명 패턴 | URL 포함 | 용도 | 예시 |
|------------|---------|------|------|
| `(folder)` | ❌ 포함 안 됨 | 그룹화, 레이아웃 분리 | `(auth)`, `(tabs)` |
| `_layout.js` | ❌ 포함 안 됨 | 레이아웃 파일 | `_layout.js` |
| `index.js` | ✅ 포함됨 | 기본 페이지 | `index.js` |
| `[id].js` | ✅ 포함됨 | 동적 라우트 | `[id].js` |
| `[...slug].js` | ✅ 포함됨 | Catch-all | `[...slug].js` |
| 일반 폴더 | ✅ 포함됨 | 일반 라우트 | `board`, `dashboard` |

## 실제 URL 예시

### 현재 프로젝트의 실제 URL

```
파일: app/(auth)/login.js
URL: /login

파일: app/(tabs)/index.js
URL: /

파일: app/(tabs)/study.js
URL: /study

파일: app/board/information/[id].js
URL: /board/information/123

파일: app/dashboard/overview.js
URL: /dashboard/overview

파일: app/students/roster.js
URL: /students/roster
```

## 언제 괄호를 사용하나요?

### ✅ 괄호 사용 권장

1. **레이아웃이 다른 그룹**
   - `(auth)` - 인증 화면 (로그인 전)
   - `(tabs)` - 메인 화면 (탭 네비게이션)

2. **URL을 깔끔하게 유지하고 싶을 때**
   - `/login` (괄호 사용)
   - `/auth/login` (괄호 없이)

3. **논리적 그룹화**
   - 관련 화면들을 하나로 묶기

### ❌ 괄호 사용 불필요

1. **URL에 경로가 필요한 경우**
   - `/dashboard/overview` - dashboard가 URL에 필요
   - `/students/roster` - students가 URL에 필요

2. **일반적인 폴더 구조**
   - 기능별로 폴더 분리

## 요약

### 괄호 `()`의 의미

- **URL에 포함되지 않음** - 구조화만 위한 폴더
- **Next.js와 동일** - 같은 개념
- **레이아웃 분리** - 각 그룹에 다른 레이아웃 적용 가능

### 특수 폴더명

1. `(folder)` - 그룹 라우트 (URL 포함 안 됨)
2. `_layout.js` - 레이아웃 파일 (URL 포함 안 됨)
3. `index.js` - 기본 페이지 (URL 포함됨)
4. `[id].js` - 동적 라우트 (URL 포함됨)
5. `[...slug].js` - Catch-all (URL 포함됨)

### 현재 프로젝트

- `(auth)`, `(tabs)` - 그룹 라우트 사용 ✅
- `board`, `dashboard` 등 - 일반 폴더 사용 ✅
- `[id].js` - 동적 라우트 사용 ✅

## 참고

- [Expo Router File-based Routing](https://docs.expo.dev/router/introduction/)
- [Next.js Route Groups](https://nextjs.org/docs/app/building-your-application/routing/route-groups)
- [React Navigation File-based Routing](https://reactnavigation.org/docs/file-based-routing/)

