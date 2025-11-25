# 📘 React Hook Form & Zod 완전 정복 가이드

이 문서는 `react-hook-form`과 `zod`를 사용하여 폼 유효성 검사를 구현하는 핵심 개념을 설명합니다.

---

## 1. Zod 스키마 정의 (규칙판 만들기)

`Zod`는 데이터의 모양과 규칙을 정의하는 라이브러리입니다.

```javascript
// 1. Zod 스키마 정의
const signupSchema = z.object({
  email: z.string().email('유효한 이메일 주소를 입력해주세요.'),
  password: z.string().min(6, '비밀번호는 최소 6자 이상이어야 합니다.'),
  confirmPassword: z.string(),
  name: z.string().min(2, '이름은 최소 2자 이상이어야 합니다.'),
}).refine((data) => data.password === data.confirmPassword, {
  message: '비밀번호가 일치하지 않습니다.',
  path: ['confirmPassword'],
});
```

### 🔍 코드 분석

1.  **`z.object({ ... })`**:
    *   "검사할 데이터는 **객체(Object)** 형태야"라고 선언합니다. (폼 데이터는 `{ email: '...', password: '...' }` 형태니까요.)

2.  **필드별 규칙 (Chaining)**:
    *   `.string()`: 글자(String)여야 해. (1차 관문)
    *   `.email()`: 이메일 형식(@)이어야 해. (2차 관문)
    *   `.min(6)`: 최소 6글자 이상이어야 해.
    *   **에러 메시지**: 괄호 안의 `'문구'`는 규칙을 어겼을 때 보여줄 메시지입니다.

3.  **`.refine()` (고난이도 규칙)**:
    *   필드 하나만 보는 게 아니라, **전체 데이터**를 보고 비교할 때 사용합니다. (예: 비밀번호 확인)
    *   **첫 번째 인자 (검사 함수)**: `(data) => data.password === data.confirmPassword` (둘이 같니?)
    *   **두 번째 인자 (옵션)**:
        *   `message`: 틀렸을 때 띄울 말.
        *   `path`: 에러 메시지를 **누구 밑에** 띄울지 결정 (`['confirmPassword']` = 확인창 밑에).

---

## 2. useForm 훅 초기화 (관리자 고용하기)

`useForm`은 폼의 상태(입력값, 에러, 유효성 등)를 관리해주는 **관리자**를 생성합니다.

```javascript
// 2. useForm 훅 초기화
const { control, handleSubmit, formState: { errors, isValid } } = useForm({
  resolver: zodResolver(signupSchema),
  mode: 'onBlur', // 포커스를 잃을 때 유효성 검사
});
```

### 🔍 코드 분석

1.  **옵션 설정 (`{ ... }`)**:
    *   **`resolver: zodResolver(signupSchema)`**:
        *   "관리자님, 유효성 검사는 제가 만든 `signupSchema` 규칙대로 해주세요."
        *   `zodResolver`는 Zod의 규칙을 React Hook Form이 이해할 수 있게 통역해줍니다.
    *   **`mode: 'onBlur'`**:
        *   "검사는 언제 할까요?" -> "입력하다가 딴 데 클릭했을 때(Blur) 해주세요."
        *   (`onChange`로 하면 타자 칠 때마다 검사해서 너무 번쩍거릴 수 있음)

2.  **반환값 (도구상자)**:
    *   **`control`**: **리모컨**. UI 컴포넌트(`TextInput`)와 폼 관리자를 연결해줍니다.
    *   **`handleSubmit`**: **제출 버튼 담당자**. 유효성 검사를 통과했을 때만 `onSubmit` 함수를 실행합니다.
    *   **`formState: { errors, isValid }`**: **상황판**.
        *   `errors`: 어디가 틀렸는지 에러 정보.
        *   `isValid`: 전체 폼이 유효한지(True/False). (버튼 활성화/비활성화에 사용)

---

---

## 3. UI 컴포넌트와 Props (화면 그리기)

`useForm`에서 받은 도구들을 실제 화면(`InputField`)에 어떻게 연결하는지 알아봅시다.

```javascript
<InputField 
  label="이름"
  control={control}
  name="name"
  placeholder="홍길동"
  error={errors.name}
/>
```

### 🔍 핵심 Props 분석

1.  **`error={errors.name}` (빨간 딱지 전달)**:
    *   **역할**: "야, 너 틀렸어!"라고 알려주는 빨간 딱지(에러 정보)를 전달합니다.
    *   **작동 원리**:
        1.  Zod 규칙을 어기면 `useForm`이 `errors` 장부에 기록합니다.
        2.  우리는 `errors.name`을 `InputField`에게 넘겨줍니다.
        3.  `InputField`는 에러가 있으면 테두리를 빨갛게 칠하고, 에러 메시지를 보여줍니다.
    *   **`message`는 어디서 왔나?**: Zod 스키마 정의할 때 괄호 안에 적었던 그 한글 멘트(`'이름은 최소 2자...'`)가 `errors.name.message`에 들어있습니다.

2.  **`keyboardType` (키보드 모양)**:
    *   사용자가 입력하려고 할 때 띄워줄 키보드 종류를 결정합니다.
    *   `default`: 기본 (한글/영어).
    *   `email-address`: `@`가 잘 보이는 키보드.
    *   `numeric`: 숫자만 있는 키보드.
    *   `phone-pad`: 전화번호용 (`*`, `#` 포함).

3.  **`secureTextEntry` (비밀번호 가리기)**:
    *   이 옵션을 켜면(`true`) 글자가 `••••••`로 가려집니다. 비밀번호 입력창에 필수입니다.

---

## 4. Controller와 이벤트 (연결 고리)

`TextInput`은 원래 혼자 작동하는 컴포넌트입니다. 이를 폼 관리자(`useForm`)와 연결해주기 위해 `Controller`라는 중개인을 사용합니다.

```javascript
<Controller
  control={control}
  name={name}
  render={({ field: { onChange, onBlur, value } }) => (
    <TextInput ... />
  )}
/>
```

### 🔍 이벤트의 역할

1.  **`onChange` (보고하기)**:
    *   사용자가 글자를 칠 때마다 실행됩니다.
    *   **역할**: "관리자님! 사용자가 방금 글자 쳤습니다!"라고 실시간으로 보고합니다.

2.  **`onBlur` (검사받기)**:
    *   사용자가 입력창에서 나갈 때(포커스 해제) 실행됩니다.
    *   **역할**: "관리자님! 입력 끝났으니 검사해주세요!"라고 요청합니다. 이때 유효성 검사가 실행되고 빨간 줄이 그어집니다.

3.  **`value` (보여주기)**:
    *   관리자가 가지고 있는 현재 값을 입력창에 보여줍니다.

---

## 5. 요약

> **"Zod로 규칙책을 만들고(`schema`), 그 규칙책을 폼 관리자(`useForm`)에게 쥐어줘서 감시하게 시키는 것"**이 핵심입니다.
> 그리고 **`Controller`**를 통해 입력창과 관리자를 연결하여, 입력(`onChange`)과 검사(`onBlur`)를 자동으로 처리합니다.

---

## 부록: Alert 활용법 (알림창 꾸미기)

`Alert.alert`는 단순한 알림 외에도 버튼을 커스터마이징할 수 있습니다.

```javascript
Alert.alert(
  '제목', 
  '내용', 
  [
    { text: '취소', style: 'cancel' }, // 굵은 파란색 (iOS)
    { 
      text: '삭제', 
      style: 'destructive', // 빨간색 (iOS)
      onPress: () => console.log('삭제됨') 
    },
    { text: '확인', onPress: () => console.log('OK') }
  ],
  { cancelable: true } // 바깥 눌러서 닫기 가능 여부
);
```

### 💡 주요 옵션
*   **`onPress`**: 버튼을 눌렀을 때 실행할 함수입니다. (예: 화면 이동, 삭제 로직 등)
*   **`style` (iOS 전용)**:
    *   `default`: 기본 파란색.
    *   `cancel`: 취소용 굵은 파란색.
    *   `destructive`: 위험한 작업용 **빨간색**.
*   **`cancelable`**: 알림창 바깥을 눌렀을 때 닫히게 할지 설정합니다. (중요한 알림은 `false`로 설정)

---

## 심화: Form 컴포넌트 Props 완전 해부

`InputField`와 `Controller`에서 사용된 모든 Props를 하나씩 뜯어봅시다.

### 1. `InputField` (우리가 만든 재사용 컴포넌트)

```javascript
<InputField 
  label="이름"             // 1. 라벨
  control={control}       // 2. 리모컨
  name="name"             // 3. 필드 이름
  placeholder="홍길동"      // 4. 힌트 텍스트
  error={errors.name}     // 5. 에러 정보
  keyboardType="..."      // 6. 키보드 타입 (옵션)
  secureTextEntry         // 7. 비밀번호 가리기 (옵션)
/>
```

*   **`label`**: 입력창 위에 표시될 제목입니다. (예: "이메일", "비밀번호")
*   **`control`**: `useForm`에서 나온 **리모컨**입니다. 이걸 자식인 `Controller`에게 그대로 전달해야 연결이 끊기지 않습니다.
*   **`name`**: 이 입력창이 **어떤 데이터**인지 식별하는 ID입니다. Zod 스키마의 키(`email`, `password` 등)와 **정확히 일치**해야 합니다.
*   **`error`**: `errors.name` 같은 에러 객체입니다. 이 안에 `message`("이름을 입력하세요")가 들어있습니다.

### 2. `Controller` (React Hook Form의 핵심)

```javascript
<Controller
  control={control}   // 리모컨 연결
  name={name}         // 필드 이름 연결
  render={({ field: { onChange, onBlur, value } }) => ( ... )}
/>
```

*   **`render`**: **"화면에 뭘 그릴지"** 결정하는 함수입니다.
    *   이 함수는 `field`라는 객체를 인자로 받는데, 여기에 **3대장(`onChange`, `onBlur`, `value`)**이 들어있습니다.
    *   우리는 이 3대장을 `TextInput`의 Props에 꽂아주기만 하면 됩니다.

### 3. `TextInput` (React Native 기본 컴포넌트)

```javascript
<TextInput
  style={[styles.input, error && styles.inputError]} // 에러 시 스타일 변경
  onBlur={onBlur}          // 포커스 잃을 때 -> 검사 실행
  onChangeText={onChange}  // 글자 바뀔 때 -> 값 업데이트
  value={value}            // 현재 값 -> 화면 표시
  placeholderTextColor="#aaa" // 힌트 글자 색상
  {...props}               // 나머지 잡다한 설정들 (keyboardType 등)
/>
```

*   **`onChangeText`**: (주의) 웹에서는 `onChange`지만, React Native `TextInput`에서는 `onChangeText`를 씁니다. 사용자가 입력한 **글자(text)**를 바로 줍니다.
*   **`{...props}`**: `InputField`가 받은 나머지 설정들(`placeholder`, `secureTextEntry` 등)을 몽땅 `TextInput`에게 넘겨주는 문법(Spread Operator)입니다. 덕분에 `InputField`는 유연하게 재사용될 수 있습니다.

---

## 환경 설정 및 버전 호환성 (Troubleshooting)

`zod`와 `@hookform/resolvers`는 버전 호환성이 매우 중요합니다.
최신 버전(Alpha/Beta)을 사용할 경우 `TypeError: right operand of 'instanceof' is not an object` 같은 에러가 발생할 수 있습니다.

### ✅ 권장 버전 (Stable)
가장 안정적으로 동작하는 버전 조합입니다.

*   **zod**: `v3.23.8` (v3.x 권장)
*   **@hookform/resolvers**: `v3.9.0` (v3.x 권장)

### 🛠️ 설치 명령어
만약 에러가 발생한다면, 아래 명령어로 버전을 맞춰주세요.

```bash
npm install zod@^3.23.8 @hookform/resolvers@^3.9.0
```



