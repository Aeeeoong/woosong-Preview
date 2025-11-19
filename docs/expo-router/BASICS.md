# Expo Router 기초 가이드

## React Navigation vs Expo Router

### React Navigation (기존 방식)
```javascript
// 수동으로 모든 화면을 등록해야 함
<Stack.Navigator>
  <Stack.Screen name="Login" component={LoginScreen} />
  <Stack.Screen name="Home" component={HomeScreen} />
  <Stack.Screen name="Profile" component={ProfileScreen} />
</Stack.Navigator>

// 화면에서 이동
navigation.navigate('Login');
navigation.navigate('Home');
```

### Expo Router (파일 시스템 기반)
```javascript
// 파일 구조가 자동으로 라우트가 됨
// app/login.js → /login
// app/home.js → /home
// app/profile.js → /profile

// _layout.js에서는 옵션만 설정
<Stack screenOptions={{ headerShown: false }} />
// 파일이 있으면 자동으로 인식됨!

// 화면에서 이동
router.push('/login');
router.push('/home');
```

## 핵심 차이점

### 1. 화면 등록 방식

**React Navigation:**
- 모든 화면을 수동으로 등록해야 함
- `name`과 `component`를 명시적으로 지정
- 파일 구조와 무관

**Expo Router:**
- 파일이 있으면 자동으로 라우트 생성
- `Stack.Screen`을 선언하지 않아도 됨 (옵션 설정 시에만 선언)
- 파일명 = 라우트 이름

### 2. _layout.js에서 Stack.Screen 선언

#### ❌ 불필요한 선언 (옵션이 없을 때)
```javascript
// app/(auth)/_layout.js
<Stack screenOptions={{ headerShown: false }}>
  <Stack.Screen name="login" />  // ← 이건 불필요!
</Stack>
```

**이유**: `login.js` 파일이 있으면 자동으로 인식되므로 선언할 필요가 없습니다.

#### ✅ 필요한 경우 (옵션을 설정할 때)
```javascript
// app/(auth)/_layout.js
<Stack screenOptions={{ headerShown: false }}>
  <Stack.Screen 
    name="login" 
    options={{ 
      title: '로그인',
      headerShown: true,
      // 기타 옵션
    }} 
  />
</Stack>
```

**이유**: 특정 화면에만 다른 옵션을 적용하려면 선언해야 합니다.

#### ✅ 가장 간단한 방법 (모든 화면에 동일한 옵션)
```javascript
// app/(auth)/_layout.js
<Stack screenOptions={{ headerShown: false }} />
// 파일이 있으면 자동으로 인식됨!
```

## 실제 예시

### 현재 프로젝트 구조

```
app/
├── (auth)/
│   ├── _layout.js    ← Stack 설정
│   └── login.js       ← 자동으로 /(auth)/login 라우트 생성
├── (tabs)/
│   ├── _layout.js    ← Tabs 설정
│   ├── index.js      ← 자동으로 /(tabs) 라우트 생성
│   ├── study.js      ← 자동으로 /(tabs)/study 라우트 생성
│   └── profile.js    ← 자동으로 /(tabs)/profile 라우트 생성
```

### _layout.js 작성 방법

#### 방법 1: 옵션 없이 (가장 간단) ⭐
```javascript
// app/(auth)/_layout.js
export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }} />
    // login.js 파일이 있으면 자동으로 인식됨!
  );
}
```

#### 방법 2: 특정 화면에 옵션 적용
```javascript
// app/(auth)/_layout.js
export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen 
        name="login" 
        options={{ 
          title: '로그인',
          headerShown: true,  // 이 화면만 헤더 표시
        }} 
      />
    </Stack>
  );
}
```

#### 방법 3: 여러 화면에 각각 옵션 적용
```javascript
// app/dashboard/_layout.js
export default function DashboardLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="overview" 
        options={{ title: '학사 지표 요약' }} 
      />
      <Stack.Screen 
        name="alerts" 
        options={{ title: '알림 센터' }} 
      />
    </Stack>
  );
}
```

## name 속성 규칙

### 파일명과 name이 일치해야 함

```
파일: app/(auth)/login.js
name: "login" ✅

파일: app/dashboard/overview.js
name: "overview" ✅

파일: app/board/information/[id].js
name: "information/[id]" ✅
```

### 동적 라우트

```
파일: app/users/[id].js
라우트: /users/123
name: "users/[id]" ✅

파일: app/posts/[slug].js
라우트: /posts/my-post
name: "posts/[slug]" ✅
```

## 요약

1. **파일이 있으면 자동으로 라우트 생성** - Stack.Screen 선언 불필요
2. **옵션을 설정하려면 선언** - 특정 화면에만 다른 옵션 적용 시
3. **name은 파일명과 일치** - 확장자(.js) 제외
4. **그룹 라우트** - `(auth)`, `(tabs)` 같은 괄호는 URL에 포함되지 않음

## 현재 프로젝트 권장 사항

옵션이 없는 경우 Stack.Screen을 제거하는 것이 더 깔끔합니다:

```javascript
// Before
<Stack screenOptions={{ headerShown: false }}>
  <Stack.Screen name="login" />  // 불필요
</Stack>

// After (권장)
<Stack screenOptions={{ headerShown: false }} />
// login.js 파일이 있으면 자동으로 인식됨!
```

