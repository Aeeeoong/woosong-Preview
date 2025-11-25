# 🚀 React Native Essential UI/UX & Libraries Guide

React Native 개발자로서 성장하기 위해 꼭 경험해봐야 할 **업계 표준(Industry Standards)**과 **필수 UI/UX 패턴**을 정리했습니다.
현재 계획 중인 **회원가입(Form)**과 **게시물 CRUD** 기능을 구현하면서 적용해보기 좋은 항목들입니다.

---

## 1. 📝 폼(Form) & 입력 경험 (User Input)

회원가입, 프로필 수정에서 가장 중요한 것은 **"사용자가 귀찮아하지 않게 만드는 것"**입니다.

### ✅ 꼭 경험해봐야 할 UI/UX
1.  **유효성 검사 (Real-time Validation)**
    *   **What**: 이메일 형식이 맞는지, 비밀번호가 규칙에 맞는지 입력하는 즉시 피드백 주기.
    *   **Why**: 제출 버튼 누르고 나서 에러 띄우면 사용자는 짜증납니다.
    *   **Library**: `react-hook-form` (상태 관리), `zod` (검증 로직).

2.  **키보드 핸들링 (Keyboard Handling)**
    *   **What**: 키보드가 올라왔을 때 입력창이 가려지지 않게 하기. 배경 터치 시 키보드 내리기.
    *   **Library**: `KeyboardAvoidingView` (내장), `react-native-keyboard-aware-scroll-view`.

3.  **입력 마스킹 (Input Masking)**
    *   **What**: 전화번호 입력 시 자동으로 하이픈(-) 넣기, 생년월일 포맷팅.
    *   **Library**: `react-native-mask-input`.

4.  **포커스 이동 (Focus Management)**
    *   **What**: '다음' 키를 누르면 자동으로 다음 입력창으로 포커스 이동.

---

## 2. 📋 리스트 & 데이터 표현 (Lists & Feeds)

게시판, 피드 기능의 핵심은 **"부드러운 스크롤"**과 **"로딩 경험"**입니다.

### ✅ 꼭 경험해봐야 할 UI/UX
1.  **무한 스크롤 (Infinite Scroll) & 페이지네이션**
    *   **What**: 스크롤이 바닥에 닿으면 다음 데이터 불러오기.
    *   **Library**: `FlatList`의 `onEndReached`.

2.  **당겨서 새로고침 (Pull to Refresh)**
    *   **What**: 리스트를 아래로 당겨서 최신 데이터 로드.
    *   **Library**: `RefreshControl`.

3.  **스켈레톤 로딩 (Skeleton Loading)**
    *   **What**: 뱅글뱅글 도는 스피너 대신, 콘텐츠의 뼈대 모양을 보여주며 로딩.
    *   **Why**: 체감 로딩 속도가 훨씬 빨라 보입니다.
    *   **Library**: `moti` (추천) 또는 직접 구현.

4.  **낙관적 업데이트 (Optimistic Updates)**
    *   **What**: '좋아요'를 누르면 서버 응답을 기다리지 않고 **일단 하트 색을 채우고**, 나중에 실패하면 롤백.
    *   **Why**: 앱이 엄청나게 빠릿빠릿하게 느껴집니다.
    *   **Library**: `@tanstack/react-query`.

---

## 3. 🛠 CRUD & 인터랙션 (Interaction)

게시물 작성/수정/삭제 시 네이티브 앱다운 느낌을 주는 것이 중요합니다.

### ✅ 꼭 경험해봐야 할 UI/UX
1.  **바텀 시트 (Bottom Sheet)**
    *   **What**: 수정/삭제 버튼을 눌렀을 때 아래에서 올라오는 메뉴.
    *   **Why**: 모달보다 한 손 조작이 편하고 트렌디합니다.
    *   **Library**: `@gorhom/bottom-sheet` (사실상 표준).

2.  **스와이프 액션 (Swipeable Item)**
    *   **What**: 리스트 아이템을 옆으로 밀어서 '삭제' 또는 '수정'.
    *   **Library**: `react-native-gesture-handler`의 `Swipeable`.

3.  **토스트 메시지 (Toast Message)**
    *   **What**: "저장되었습니다" 같은 짧은 알림을 화면 하단에 잠시 띄웠다 끄기.
    *   **Library**: `react-native-toast-message` 또는 직접 구현 (애니메이션 연습용으로 좋음).

---

## 4. 🎨 애니메이션 & 제스처 (Animation)

앱의 퀄리티를 결정짓는 "한 끗"입니다.

### ✅ 꼭 경험해봐야 할 UI/UX
1.  **레이아웃 애니메이션 (Layout Animation)**
    *   **What**: 리스트에서 항목이 삭제될 때 팍! 사라지는 게 아니라 부드럽게 줄어들며 사라지기.
    *   **Library**: `react-native-reanimated` (필수).

2.  **공유 요소 전환 (Shared Element Transition)**
    *   **What**: 리스트의 이미지를 누르면 그 이미지가 커지면서 상세 화면의 헤더가 되는 효과.
    *   **Library**: `react-native-reanimated`.

---

## 5. 📦 추천 기술 스택 (Industry Standard Stack)

현업에서 가장 많이 쓰고, 경험해두면 이력서에 쓰기 좋은 조합입니다.

| 카테고리 | 추천 라이브러리 | 설명 |
| :--- | :--- | :--- |
| **네비게이션** | `expo-router` | 파일 기반 라우팅 (현재 사용 중, 아주 좋습니다) |
| **서버 상태** | `@tanstack/react-query` | API 데이터 캐싱, 로딩, 에러 처리의 표준 |
| **폼 관리** | `react-hook-form` | 렌더링 최적화가 잘 된 폼 라이브러리 |
| **유효성 검사** | `zod` | 타입스크립트와 찰떡궁합인 스키마 검증 |
| **스타일링** | `NativeWind` (Tailwind) | 빠르고 일관된 스타일링 (또는 `StyleSheet`) |
| **아이콘** | `@expo/vector-icons` | 거의 모든 아이콘 포함 |
| **애니메이션** | `react-native-reanimated` | 60fps 부드러운 애니메이션의 표준 |

---

## 🎯 학습 로드맵 제안

1.  **Level 1 (Form)**: `react-hook-form` + `zod`로 로그인/회원가입 만들기 (유효성 검사 포함).
2.  **Level 2 (List)**: 가짜 API(JSON Placeholder 등)를 써서 게시판 목록 띄우기 + `Pull to Refresh`.
3.  **Level 3 (CRUD)**: 게시물 상세 진입, 수정/삭제 기능을 `Bottom Sheet`로 구현하기.
4.  **Level 4 (UX)**: `React Query` 붙여서 캐싱과 낙관적 업데이트 경험하기.
