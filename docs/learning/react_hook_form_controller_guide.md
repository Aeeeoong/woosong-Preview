# 🎮 React Hook Form Controller 완전 분석

네, 정확하게 보셨습니다! 💯
**`Controller`**는 `useForm`(본부)과 **우리가 만든 커스텀 컴포넌트**(현장 요원)를 연결해주는 **"중계기(Adapter)"** 역할을 합니다.

우리가 커스텀 컴포넌트를 만들 때 `Controller`를 감싸는 이유는, **"React Native의 다양한 입력 방식(터치, 타이핑, 선택 등)을 `react-hook-form`이 이해할 수 있는 표준 신호로 변환하기 위해서"**입니다.

---

## 1. Controller의 핵심 Props 3대장

`Controller`를 쓸 때 우리가 넘겨준 Props는 딱 3가지였습니다. 왜 썼는지 알아봅시다.

### ① `control` (필수)
*   **역할**: **"어느 폼에 소속된 녀석인가?"**
*   **이유**: `useForm()`을 호출하면 `control`이라는 객체가 나옵니다. 이걸 넘겨줘야 이 Controller가 "아, 나는 회원가입 폼의 일부구나"라고 알고 데이터를 거기로 보냅니다.

### ② `name` (필수)
*   **역할**: **"내 이름표(ID)는 무엇인가?"**
*   **이유**: `email`, `password`, `gender` 처럼 고유한 이름이 있어야 나중에 `data.email` 처럼 값을 꺼낼 수 있습니다. **Zod 스키마의 키와 100% 일치**해야 합니다.

### ③ `render` (가장 중요 ⭐)
*   **역할**: **"실제로 화면에 뭘 그릴 것인가?"**
*   **이유**: `Controller` 자체는 화면에 아무것도 그리지 않습니다. 대신 "내가 관리하는 데이터와 함수들을 줄 테니, 네가 알아서 그려봐"라고 `render` 함수에게 시킵니다.

---

## 2. `render` 함수가 주는 선물 (`field`)

`render` 함수는 `field`라는 객체를 인자로 줍니다. 이 안에 **"연결에 필요한 모든 것"**이 들어있습니다.

```javascript
render={({ field: { onChange, onBlur, value } }) => ( ... )}
```

| 속성 | 의미 | 역할 | 우리의 사용법 (연결) |
| :--- | :--- | :--- | :--- |
| **`value`** | **현재 값** | 폼 상태에 저장된 현재 값을 보여줍니다. | `TextInput`의 `value`나 `Checkbox`의 상태(`checked`)로 연결 |
| **`onChange`** | **값 변경 신고** | 값이 바뀌었을 때 폼 본부에 알립니다. | "유저가 이걸 입력했어!"라고 `onChange(새로운값)` 호출 |
| **`onBlur`** | **입력 끝 신고** | 포커스가 빠졌을 때 알립니다. | "입력 끝났으니 유효성 검사 해줘!"라고 `onBlur()` 호출 |

---

## 3. 실전: 컴포넌트별 연결 전략 (Case Study)

우리가 만든 4가지 컴포넌트가 어떻게 다르게 연결되었는지 비교해보세요.

### ① 텍스트 입력 (`TextInput`)
가장 직관적입니다. 글자가 바뀔 때마다 신고합니다.
```javascript
<TextInput
  value={value}             // 1. 현재 값 보여주기
  onChangeText={onChange}   // 2. 글자 칠 때마다 onChange(글자) 호출
  onBlur={onBlur}           // 3. 나갈 때 검사 요청
/>
```

### ② 체크박스 (`Checkbox`)
클릭할 때마다 `true` / `false`를 뒤집어서 신고합니다.
```javascript
<Pressable
  onPress={() => onChange(!value)} // ⭐ 중요: 현재 값(value)의 반대(!)를 신고
>
  <Checkbox status={value ? 'checked' : 'unchecked'} />
</Pressable>
```

### ③ 라디오 버튼 (`RadioButton`)
여러 개 중 하나를 선택하면, 그 선택된 값을 신고합니다.
```javascript
<RadioButton.Group
  value={value}             // 현재 선택된 값 (예: 'male')
  onValueChange={onChange}  // ⭐ 중요: 선택된 값(value)을 그대로 신고
>
  {/* ... */}
</RadioButton.Group>
```

### ④ 셀렉트 박스 (`Select` / Modal)
목록에서 아이템을 클릭하면, 그 아이템을 신고합니다.
```javascript
<Pressable
  onPress={() => {
    onChange(item);         // ⭐ 중요: 클릭한 아이템('컴퓨터공학과')을 신고
    setModalVisible(false); // 그리고 모달 닫기
  }}
>
  <Text>{item}</Text>
</Pressable>
```

---

## 4. 요약

> **"커스텀 컴포넌트를 만든다는 것"**은 결국,
>
> 1.  `Controller`에게서 `value`, `onChange`를 받아온다.
> 2.  내 컴포넌트가 **보여줄 때**는 `value`를 쓴다.
> 3.  유저가 **조작할 때**는 `onChange(새로운값)`을 부른다.
>
> 이 3박자를 맞추는 과정입니다! 🎵
