# Level 1.5: 사용자 정보 저장 (Persistence)

## 목표 설명
현재 메모리 상에서만 동작하는 로그인/회원가입 기능을 `AsyncStorage`를 사용하여 영구 저장되도록 개선합니다.
이를 통해 앱을 껐다 켜도 회원 정보가 유지되고, 방금 가입한 정보로 로그인이 가능해집니다.

## 제안된 변경 사항

### 종속성 (Dependencies)
- `@react-native-async-storage/async-storage`: 로컬 데이터 저장을 위한 라이브러리.

### 수정 사항

#### [MODIFY] `src/context/AuthContext.js`
- **상태 관리**: `isLoggedIn` 외에 `user` 정보도 관리.
- **`signup` 함수 추가**:
    - 입력받은 유저 정보(이메일, 비번, 이름)를 `AsyncStorage`에 저장 (`user_storage` 키 사용).
    - 저장 성공 시 자동 로그인 처리 또는 로그인 화면으로 이동.
- **`login` 함수 개선**:
    - 입력받은 이메일/비번이 저장된 정보와 일치하는지 확인.
    - 일치하면 로그인 성공, 불일치하면 에러 반환.
- **`logout` 함수 개선**:
    - 로그아웃 시 세션 상태 초기화.

#### [MODIFY] `app/(auth)/signup.js`
- `onSubmit` 핸들러 수정:
    - `console.log` 대신 `AuthContext`의 `signup` 함수 호출.
    - 가입 성공 후 로그인 화면으로 이동.

#### [MODIFY] `app/(auth)/login.js`
- 로그인 폼에 `email`, `password` 입력 상태 추가 (현재는 버튼만 있음).
- `handleLogin` 수정:
    - `AuthContext`의 `login` 함수 호출.
    - 실패 시 Alert 표시.

## 검증 계획

### 수동 검증
1.  **회원가입**:
    - `signup.js`에서 정보 입력 후 가입 -> 성공 메시지 확인.
2.  **로그인**:
    - 방금 가입한 정보로 로그인 시도 -> 성공 -> 메인 화면 이동.
    - 틀린 정보로 로그인 시도 -> 실패 -> 에러 메시지 확인.
3.  **앱 재시작**:
    - (심화) 앱을 껐다 켜도 로그인 상태가 유지되는지 확인 (이번 단계에서는 선택 사항).
