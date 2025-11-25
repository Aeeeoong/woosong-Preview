# 🎨 React Native Paper란?

**React Native Paper**는 React Native 앱을 예쁘고 빠르게 만들기 위한 **UI 컴포넌트 라이브러리**입니다.
구글의 **Material Design(머티리얼 디자인)** 가이드를 충실히 따르고 있습니다.

---

## 1. 왜 쓰나요?

### ① "디자인 고민 끝!"
버튼, 카드, 체크박스 같은 걸 일일이 디자인하려면 시간이 많이 걸립니다.
Paper를 쓰면 이미 **완성된 고퀄리티 디자인**을 바로 가져다 쓸 수 있습니다.

### ② "안드로이드 & 아이폰 통일"
원래 체크박스 같은 건 안드로이드와 아이폰 모양이 다릅니다.
Paper를 쓰면 **두 기기에서 똑같은 모양**으로 보이게 해줍니다.

### ③ "접근성(Accessibility) 내장"
시각 장애인을 위한 스크린 리더 지원 등이 기본적으로 잘 되어 있습니다.

---

## 2. 우리가 사용한 컴포넌트

이번 회원가입 화면(`signup.js`)에서 우리는 다음 두 가지를 Paper에서 빌려 썼습니다.

### 🔘 `RadioButton` (라디오 버튼)
```javascript
import { RadioButton } from 'react-native-paper';

<RadioButton value="male" color="#2563ff" />
```
*   직접 동그라미 그리고, 선택되면 색칠하는 로직을 짤 필요가 없습니다.

### ☑️ `Checkbox` (체크박스)
```javascript
import { Checkbox } from 'react-native-paper';

<Checkbox status={checked ? 'checked' : 'unchecked'} />
```
*   네모 박스 그리고, 체크 아이콘 넣는 수고를 덜어줍니다.

---

## 3. 그 외 유명한 컴포넌트들

*   **`Button`**: 다양한 스타일(채워진 버튼, 테두리 버튼 등) 지원
*   **`Card`**: 그림자 효과가 들어간 카드 모양 컨테이너
*   **`TextInput`**: 밑줄 애니메이션이 들어간 입력창 (우리는 직접 만들었지만 Paper 것도 훌륭합니다)
*   **`Appbar`**: 상단 네비게이션 바

---

## 4. 🔥 자주 쓰는 컴포넌트 Best 5

실무에서 가장 많이 사용하는 핵심 컴포넌트들을 소개합니다.

### ① `Button` (버튼)
기본 버튼보다 훨씬 다양한 스타일을 지원합니다.
```javascript
<Button mode="contained" onPress={() => console.log('Pressed')}>
  채워진 버튼
</Button>
<Button mode="outlined">테두리 버튼</Button>
<Button mode="text">글자만 있는 버튼</Button>
```

### ② `TextInput` (입력창)
밑줄 애니메이션(Flat)이나 박스 형태(Outlined)를 쉽게 만들 수 있습니다.
```javascript
<TextInput
  label="이메일"
  mode="outlined" // or "flat"
  right={<TextInput.Icon icon="eye" />} // 눈 아이콘 추가 가능
/>
```

### ③ `Card` (카드)
이미지, 제목, 내용을 묶어서 보여줄 때 최고입니다. (인스타그램 피드 같은 느낌)
```javascript
<Card>
  <Card.Cover source={{ uri: 'https://picsum.photos/700' }} />
  <Card.Title title="카드 제목" subtitle="부제목" />
  <Card.Content>
    <Text>카드 내용입니다.</Text>
  </Card.Content>
</Card>
```

### ④ `FAB` (둥둥 떠있는 버튼)
화면 우측 하단에 떠있는 + 버튼(Floating Action Button)입니다.
```javascript
<FAB
  icon="plus"
  style={styles.fab}
  onPress={() => console.log('Pressed')}
/>
```

### ⑤ `Snackbar` (잠깐 떴다 사라지는 알림)
"저장되었습니다" 같은 메시지를 하단에 띄울 때 씁니다.
```javascript
<Snackbar
  visible={visible}
  onDismiss={() => setVisible(false)}
  action={{ label: '취소', onPress: () => {} }}
>
  저장되었습니다.
</Snackbar>
```

---

## 5. 결론

> **"바퀴를 다시 발명하지 마라"**

체크박스나 라디오 버튼처럼 **표준화된 UI**는 직접 만드는 것보다 `React Native Paper` 같은 잘 만들어진 라이브러리를 쓰는 게 정신 건강에 좋습니다! 👍
