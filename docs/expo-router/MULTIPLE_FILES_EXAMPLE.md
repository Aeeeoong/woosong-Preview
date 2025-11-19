# 여러 파일이 있을 때 예시

## 시나리오: login1.js, login2.js, login3.js가 있을 때

### 파일 구조

```
app/(auth)/
├── _layout.js
├── login.js      → /(auth)/login
├── login1.js     → /(auth)/login1
├── login2.js     → /(auth)/login2
└── login3.js     → /(auth)/login3
```

### _layout.js 설정

#### 방법 1: 모두 자동 인식 (권장) ⭐

```javascript
// app/(auth)/_layout.js
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AuthLayout() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }} />
      {/* 
        다음 파일들이 모두 자동으로 인식됨:
        - login.js   → name: "login"
        - login1.js  → name: "login1"
        - login2.js  → name: "login2"
        - login3.js  → name: "login3"
      */}
    </SafeAreaView>
  );
}
```

**장점:**
- ✅ 코드가 간단함
- ✅ 새 파일 추가 시 자동 인식
- ✅ 유지보수 쉬움

#### 방법 2: 특정 파일에만 옵션 적용

```javascript
// app/(auth)/_layout.js
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AuthLayout() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        {/* login1만 다른 옵션 적용 */}
        <Stack.Screen 
          name="login1" 
          options={{ 
            headerShown: true,
            title: '이메일 로그인'
          }} 
        />
        
        {/* login2도 다른 옵션 적용 */}
        <Stack.Screen 
          name="login2" 
          options={{ 
            headerShown: true,
            title: '전화번호 로그인'
          }} 
        />
        
        {/* login, login3는 기본 옵션 사용 (headerShown: false) */}
      </Stack>
    </SafeAreaView>
  );
}
```

### 각 파일 예시

#### login.js
```javascript
// app/(auth)/login.js
export default function LoginScreen() {
  return <View>기본 로그인</View>;
}
```

#### login1.js
```javascript
// app/(auth)/login1.js
export default function Login1Screen() {
  return <View>이메일 로그인</View>;
}
```

#### login2.js
```javascript
// app/(auth)/login2.js
export default function Login2Screen() {
  return <View>전화번호 로그인</View>;
}
```

#### login3.js
```javascript
// app/(auth)/login3.js
export default function Login3Screen() {
  return <View>소셜 로그인</View>;
}
```

### 다른 화면에서 접근

```javascript
import { useRouter } from 'expo-router';

export default function SomeScreen() {
  const router = useRouter();
  
  return (
    <View>
      <Button onPress={() => router.push('/(auth)/login')}>
        기본 로그인
      </Button>
      <Button onPress={() => router.push('/(auth)/login1')}>
        이메일 로그인
      </Button>
      <Button onPress={() => router.push('/(auth)/login2')}>
        전화번호 로그인
      </Button>
      <Button onPress={() => router.push('/(auth)/login3')}>
        소셜 로그인
      </Button>
    </View>
  );
}
```

## 파일명 규칙

### ✅ 올바른 파일명

```
login.js        → name: "login"
login1.js       → name: "login1"
login2.js       → name: "login2"
signup.js       → name: "signup"
forgot-password.js → name: "forgot-password"
```

### ❌ 잘못된 파일명

```
Login.js        → 대문자 시작 (권장하지 않음)
login-1.js      → 하이픈 사용 가능하지만 camelCase 권장
login_1.js      → 언더스코어 사용 가능하지만 camelCase 권장
```

## 동적 라우트와의 차이

### 일반 파일
```
login1.js  → /(auth)/login1
login2.js  → /(auth)/login2
```

### 동적 라우트 (다른 방식)
```
[id].js    → /(auth)/123, /(auth)/456 (동적)
[...slug].js → /(auth)/a/b/c (중첩 경로)
```

## 요약

1. **파일이 있으면 자동 인식** - Stack.Screen 선언 불필요
2. **파일명 = 라우트 이름** - login1.js → name: "login1"
3. **옵션은 선택적** - 필요할 때만 Stack.Screen 선언
4. **모든 파일에 레이아웃 자동 적용** - _layout.js의 설정이 모두 적용됨

