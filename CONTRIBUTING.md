# Woosong Preview 개발 가이드 (Development Guide)

이 문서는 **Woosong Preview** 프로젝트에 참여하는 모든 개발자(특히 신입 개발자분들! 👋)를 위한 협업 가이드입니다.
우리가 함께 일관성 있는 코드를 작성하고, 효율적으로 협업하기 위해 아래 내용들을 꼭 읽어주세요.

---

## 1. 기술 스택 (Tech Stack)

*   **Framework**: React Native (Expo)
*   **Routing**: Expo Router (`app/` 디렉토리 기반 라우팅)
*   **UI Library**: React Native Paper (기본 컴포넌트), Custom Components
*   **Form Handling**: React Hook Form + Zod (유효성 검사)
*   **State Management**: Context API (AuthContext 등)
*   **Styling**: StyleSheet + Global Styles (`src/styles/globalStyles.js`)

---

## 2. 프로젝트 구조 (Project Structure)

```
woosong-Preview/
├── app/                 # 페이지 및 라우팅 (Expo Router)
│   ├── (auth)/          # 로그인, 회원가입 등 인증 관련 화면
│   ├── (tabs)/          # 탭 네비게이션 화면 (메인, 검색 등)
│   └── _layout.js       # 전역 레이아웃 및 Provider 설정
├── src/
│   ├── components/      # 재사용 가능한 UI 컴포넌트
│   │   ├── ui/          # 버튼, 입력창 등 기초 UI (FormInputs.js 등)
│   │   └── ...          # 기능별 컴포넌트 (Search.js 등)
│   ├── context/         # 전역 상태 관리 (AuthContext 등)
│   ├── styles/          # 전역 스타일 및 색상 팔레트
│   └── utils/           # 유틸리티 함수
└── docs/                # 프로젝트 문서
```

---

## 3. 개발 규칙 (Coding Conventions)

### 3.1. 네이밍 (Naming)
*   **컴포넌트/파일**: `PascalCase` (예: `FormInput.js`, `SearchScreen.js`)
*   **함수/변수**: `camelCase` (예: `handleSearch`, `userData`)
*   **상수**: `UPPER_SNAKE_CASE` (예: `DEFAULT_SEARCH_CATEGORIES`)

### 3.2. 컴포넌트 작성 (Component Structure)
*   **함수형 컴포넌트**와 **Hooks**를 사용합니다.
*   복잡한 로직은 컴포넌트 상단에 분리하거나 커스텀 훅으로 만듭니다.
*   **주석**: 복잡한 로직이나 공통 컴포넌트에는 반드시 JSDoc 형태의 주석을 달아주세요. (Prop 설명 필수!)

### 3.3. 스타일링 (Styling)
*   **Inline Style 지양**: 가급적 `StyleSheet.create`를 사용하여 스타일을 분리합니다.
*   **Global Palette 사용**: 색상은 하드코딩하지 말고 `src/styles/globalStyles.js`의 `palette`를 사용하세요.
    ```javascript
    // Bad ❌
    color: '#2563EB'
    
    // Good ⭕
    import { palette } from '../../styles/globalStyles';
    color: palette.primary
    ```

---

## 4. 주요 컴포넌트 사용법 (Core Components)

폼(Form) 관련 작업 시 `TextInput`이나 `Picker`를 직접 쓰지 말고, **`src/components/ui/FormInputs.js`** 에 정의된 컴포넌트를 사용하세요.

### 4.1. FormInput / FormSelect
이 컴포넌트들은 두 가지 모드를 지원합니다.

**1) 제어 모드 (Controlled Mode)**
*   `react-hook-form`과 함께 사용할 때.
*   `control`과 `name` props를 넘겨줍니다.
```javascript
<FormInput
  label="이메일"
  control={control}
  name="email"
  error={errors.email}
/>
```

**2) 비제어 모드 (Uncontrolled Mode)**
*   단순 상태 관리나 검색 필터 등에서 사용할 때.
*   `value`와 `onValueChange` (또는 `onChangeText`)를 직접 넘겨줍니다.
```javascript
<FormInput
  value={keyword}
  onChangeText={setKeyword}
  placeholder="검색어 입력"
/>
```

---

## 5. API 연동 가이드 (API Integration)

서버 통신 시 `fetch`를 직접 호출하지 말고, **`src/api/client.js`** 의 `api` 객체를 사용하세요.
Base URL, 공통 헤더(토큰), 에러 처리가 미리 되어 있어 편리합니다.

### 5.1. 사용 예시
```javascript
import { api } from '../../api/client';

// GET 요청
const fetchUserData = async () => {
  try {
    const data = await api.get('/users/me');
    console.log(data);
  } catch (error) {
    // 에러 처리는 여기서 (또는 상위에서)
    Alert.alert('오류', error.message);
  }
};

// POST 요청
const login = async (email, password) => {
  try {
    const result = await api.post('/auth/login', { email, password });
    // 성공 로직
  } catch (error) {
    // 실패 로직
  }
};
```

---

## 6. 깃 협업 가이드 (Git Workflow)

### 5.1. 커밋 메시지 (Commit Messages)
*   **feat**: 새로운 기능 추가
*   **fix**: 버그 수정
*   **refactor**: 코드 리팩토링 (기능 변경 없음)
*   **style**: 스타일 수정 (CSS, 포맷팅)
*   **docs**: 문서 수정
*   **chore**: 기타 설정 변경

**예시**: `feat: 회원가입 유효성 검사 로직 추가`

### 5.2. 작업 흐름
1.  `main` 브랜치에서 최신 코드를 pull 받습니다.
2.  작업할 브랜치를 생성합니다. (예: `feat/login-page`)
3.  작업 완료 후 PR(Pull Request)을 올리고 리뷰를 받습니다.

---

## 7. 마치며 (Conclusion)

코드를 작성하다가 모르는 부분이 생기면 언제든 물어봐 주세요!
우리는 **"돌아가는 코드"**보다 **"읽기 쉽고 유지보수하기 좋은 코드"**를 지향합니다. 화이팅! 🚀
