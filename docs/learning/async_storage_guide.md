# 💾 AsyncStorage 초보자 가이드

`AsyncStorage`는 React Native 앱에서 데이터를 **영구적으로 저장**하기 위해 사용하는 가장 기본적인 라이브러리입니다.

---

## 1. 이게 뭔가요? (개념 잡기)
*   **앱 전용 메모장**: 앱을 껐다 켜도 지워지지 않는 작은 저장소입니다.
*   **Key-Value 방식**: 사물함처럼 **열쇠(Key)**와 **내용물(Value)**이 짝을 이룹니다.
    *   예: `user_name` (열쇠) -> `"홍길동"` (내용물)
*   **문자열만 저장 가능**: 숫자나 객체(`{...}`)를 저장하려면 **문자열로 변환**해야 합니다.

---

## 2. 설치하기
React Native에 기본 내장되어 있지 않으므로 따로 설치해야 합니다.

```bash
npx expo install @react-native-async-storage/async-storage
```

---

## 3. 사용법 (3가지 핵심 기능)

파일 상단에 먼저 불러옵니다.
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';
```

### ① 저장하기 (`setItem`)
데이터를 저장할 때는 `JSON.stringify`로 문자열로 바꿔서 넣는 것이 국룰입니다.

```javascript
const saveUser = async (user) => {
  try {
    // 객체를 문자열로 변환해서 저장
    const jsonValue = JSON.stringify(user); 
    await AsyncStorage.setItem('my_user_key', jsonValue);
    console.log('저장 완료!');
  } catch (e) {
    console.error('저장 실패', e);
  }
};
```

### ② 불러오기 (`getItem`)
저장된 데이터를 꺼내서 다시 원상복구(`JSON.parse`) 합니다.

```javascript
const loadUser = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('my_user_key');
    if (jsonValue != null) {
      // 문자열을 다시 객체로 변환
      const user = JSON.parse(jsonValue);
      console.log('불러온 유저:', user);
      return user;
    }
  } catch (e) {
    console.error('불러오기 실패', e);
  }
};
```

### ③ 삭제하기 (`removeItem`)
특정 키의 데이터를 지웁니다. (로그아웃 할 때 주로 사용)

```javascript
const removeUser = async () => {
  try {
    await AsyncStorage.removeItem('my_user_key');
    console.log('삭제 완료!');
  } catch (e) {
    console.error('삭제 실패', e);
  }
};
```

---

## 4. 주의사항 ⚠️
1.  **비동기(Async)**: 모든 명령어가 `await`를 써야 합니다. (저장하고 불러오는 데 시간이 조금 걸리기 때문)
2.  **용량 제한**: 약 6MB 정도의 텍스트만 저장할 수 있습니다. (동영상, 이미지는 저장 불가! ❌)
3.  **보안**: 암호화되지 않으므로 **진짜 중요한 정보(카드 번호 등)는 저장하면 안 됩니다.**

---

## 5. 심화: 앱 시작 시 로딩 처리 (Loading State) ⏳

`AsyncStorage`는 이름처럼 **비동기(Async)**라서 데이터를 불러오는 데 시간이 걸립니다.
이 때문에 앱이 켜지자마자 "로그인 됐어?" 하고 물어보면, 아직 데이터를 읽는 중이라 대답을 못 할 수 있습니다.

이때 발생하는 에러가 바로:
> `Error: Attempted to navigate before mounting the Root Layout component.`

### 해결 방법: `isLoading` 상태 만들기

데이터를 다 읽을 때까지 **"잠깐만 기다려!"**라고 하는 신호등(`isLoading`)을 만들어야 합니다.

```javascript
// AuthContext.js
const [isLoading, setIsLoading] = useState(true); // 1. 처음엔 "로딩 중"

const checkLoginStatus = async () => {
  try {
    await AsyncStorage.getItem('user_storage');
    // ... 로그인 처리 ...
  } catch (e) {
    // ... 에러 처리 ...
  } finally {
    setIsLoading(false); // 2. 다 읽었으면 "로딩 끝!"
  }
};
```

그리고 화면 이동을 담당하는 곳(`_layout.js`)에서 이 신호를 확인합니다.

```javascript
// _layout.js
useEffect(() => {
  if (isLoading) return; // 3. 로딩 중이면 아무것도 안 함 (대기)

  // 4. 로딩 끝나면 그때 로그인 여부 확인해서 이동
  if (!isLoggedIn) router.replace('/login');
  else router.replace('/home');
}, [isLoggedIn, isLoading]);
```

이렇게 하면 앱이 켜질 때 데이터가 준비될 때까지 안전하게 기다렸다가 움직입니다. 👍

