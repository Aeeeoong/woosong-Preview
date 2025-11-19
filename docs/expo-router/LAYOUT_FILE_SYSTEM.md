# _layout.js와 파일 시스템 관계

## ✅ 이해하신 내용이 정확합니다!

### 1. login.js는 (auth)/_layout.js의 하위 컴포넌트입니다

```
app/(auth)/
├── _layout.js    ← 레이아웃 (부모)
└── login.js      ← 화면 (자식)
```

**구조:**
```javascript
// app/(auth)/_layout.js
<Stack>  {/* 이 Stack이 (auth) 폴더의 모든 파일을 감쌉니다 */}
  {/* login.js가 여기에 자동으로 포함됨 */}
</Stack>
```

### 2. Stack에 login이 자동으로 배정됩니다

expo-router는 **파일 시스템을 자동으로 스캔**하여:
- `app/(auth)/login.js` 파일 발견
- 자동으로 `/login` 라우트 생성
- `_layout.js`의 Stack에 자동 포함

**명시적으로 선언할 필요 없음:**
```javascript
// ❌ 불필요
<Stack>
  <Stack.Screen name="login" />
</Stack>

// ✅ 이렇게만 하면 됨
<Stack screenOptions={{ headerShown: false }} />
// login.js 파일이 있으면 자동으로 인식됨!
```

## 여러 login 파일이 있을 때

### 예시: login1.js, login2.js, login3.js

```
app/(auth)/
├── _layout.js
├── login.js      → /(auth)/login
├── login1.js     → /(auth)/login1
├── login2.js     → /(auth)/login2
└── login3.js     → /(auth)/login3
```

### 자동 인식 방식

expo-router는 **파일명으로 자동 구분**합니다:

```javascript
// app/(auth)/_layout.js
<Stack screenOptions={{ headerShown: false }} />
// 모든 파일이 자동으로 인식됨:
// - login.js   → name: "login"
// - login1.js  → name: "login1"
// - login2.js  → name: "login2"
// - login3.js  → name: "login3"
```

### 각 파일 접근 방법

```javascript
// 다른 화면에서 이동
router.push('/(auth)/login');   // login.js
router.push('/(auth)/login1');  // login1.js
router.push('/(auth)/login2');  // login2.js
router.push('/(auth)/login3');  // login3.js
```

## 옵션을 다르게 설정하려면

### 모든 화면에 동일한 옵션
```javascript
// app/(auth)/_layout.js
<Stack screenOptions={{ headerShown: false }} />
// 모든 파일에 자동 적용
```

### 특정 화면에만 다른 옵션
```javascript
// app/(auth)/_layout.js
<Stack screenOptions={{ headerShown: false }}>
  {/* 기본 옵션은 screenOptions에 설정 */}
  
  {/* login1만 다른 옵션 적용 */}
  <Stack.Screen 
    name="login1" 
    options={{ 
      headerShown: true,
      title: '로그인 방법 1'
    }} 
  />
  
  {/* login2도 다른 옵션 적용 */}
  <Stack.Screen 
    name="login2" 
    options={{ 
      headerShown: true,
      title: '로그인 방법 2'
    }} 
  />
  
  {/* login, login3는 기본 옵션 사용 (screenOptions) */}
</Stack>
```

## 실제 예시

### 현재 프로젝트 구조

```
app/(auth)/
├── _layout.js    ← Stack으로 감싸기
└── login.js      ← 자동으로 Stack에 포함
```

**동작 방식:**
1. expo-router가 `app/(auth)/` 폴더 스캔
2. `login.js` 파일 발견
3. 자동으로 `/login` 라우트 생성
4. `_layout.js`의 Stack에 자동 포함
5. `_layout.js`의 레이아웃(SafeAreaView 등)이 login.js에 자동 적용

### 여러 파일이 있을 때

```
app/(auth)/
├── _layout.js
├── login.js
├── signup.js
├── forgot-password.js
└── verify-email.js
```

**모두 자동 인식:**
```javascript
// app/(auth)/_layout.js
<Stack screenOptions={{ headerShown: false }} />
// 다음 파일들이 모두 자동으로 포함됨:
// - login.js
// - signup.js
// - forgot-password.js
// - verify-email.js
```

## 핵심 정리

### ✅ 맞는 이해

1. **login.js는 _layout.js의 하위 컴포넌트** ✅
   - 같은 폴더에 있으면 자동으로 포함됨

2. **Stack에 login이 자동 배정** ✅
   - 파일이 있으면 자동으로 인식됨
   - 명시적으로 선언할 필요 없음

3. **여러 파일은 파일명으로 구분** ✅
   - login.js → name: "login"
   - login1.js → name: "login1"
   - login2.js → name: "login2"

### 📝 요약

- **파일 시스템 기반**: 파일이 있으면 자동으로 라우트 생성
- **_layout.js는 부모**: 같은 폴더의 모든 파일을 감쌈
- **Stack은 컨테이너**: 해당 폴더의 모든 화면을 관리
- **파일명 = 라우트 이름**: 자동으로 매핑됨

## 시각적 구조

```
app/(auth)/_layout.js
└── <Stack>                    ← 네비게이션 컨테이너
    └── <SafeAreaView>        ← 레이아웃 래퍼
        └── login.js           ← 실제 화면 (자동 포함)
            └── <View>        ← login.js의 내용
                └── 로그인 UI
```

**렌더링 순서:**
1. `_layout.js`의 Stack 렌더링
2. Stack이 SafeAreaView로 감싸기
3. login.js가 Stack 안에 자동 포함
4. login.js의 내용이 렌더링됨

