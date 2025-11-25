# 👆 React Native 버튼 컴포넌트 총정리

React Native에는 버튼을 만드는 방법이 여러 가지가 있습니다.
"도대체 뭘 써야 해?"라고 헷갈리시는 분들을 위해 정리했습니다.

---

## 1. 요약: "그냥 이거 쓰세요"

*   **최신 트렌드 & 추천**: `Pressable` (가장 강력하고 유연함)
*   **간단한 구현**: `TouchableOpacity` (여전히 많이 쓰임)
*   **정말 기본 버튼**: `Button` (스타일 수정이 거의 불가능해서 잘 안 씀)

---

## 2. 상세 비교

### ① `Button` (기본 중의 기본)
*   **특징**: OS 기본 스타일을 따릅니다. (아이폰은 파란 글씨, 안드로이드는 파란 버튼)
*   **단점**: `style` 속성이 없습니다. 색상이나 크기를 내 마음대로 못 바꿉니다.
*   **용도**: 정말 급하게 테스트할 때만 씁니다.

### ② `TouchableOpacity` (구관이 명관)
*   **특징**: 눌렀을 때 **투명도(Opacity)**가 살짝 변하면서 "눌렸다"는 느낌을 줍니다.
*   **장점**: 사용하기 매우 쉽고 직관적입니다.
*   **코드 예시**:
    ```javascript
    <TouchableOpacity onPress={...} activeOpacity={0.8}>
      <Text>버튼</Text>
    </TouchableOpacity>
    ```

### ③ `TouchableHighlight`
*   **특징**: 눌렀을 때 배경색이 어두워지거나 바뀝니다.
*   **용도**: 리스트 아이템 등을 터치할 때 주로 씁니다.
*   **단점**: 자식 컴포넌트가 하나만 있어야 하는 등 제약이 좀 있습니다.

### ④ `TouchableWithoutFeedback`
*   **특징**: 눌러도 아무런 시각적 변화가 없습니다.
*   **용도**: 배경을 눌러서 키보드를 내릴 때 등 "버튼 같지 않은 영역"을 만들 때 씁니다.

---

## 3. 👑 `Pressable` (차세대 표준)

React Native 팀에서 "기존 Touchable 시리즈들의 단점을 보완하자!"며 만든 최신 컴포넌트입니다.

### 왜 좋은가요?
1.  **상태 감지**: 눌렸는지(`pressed`), 마우스가 올라갔는지(`hovered`) 등을 정교하게 알 수 있습니다.
2.  **성능**: 기존 Touchable보다 성능이 더 좋습니다.
3.  **유연성**: 스타일을 함수로 작성할 수 있습니다.

### 코드 예시 (눌렸을 때 색 바꾸기)
```javascript
<Pressable
  onPress={...}
  style={({ pressed }) => ({
    backgroundColor: pressed ? 'darkblue' : 'blue', // 눌리면 진한 파랑, 아니면 그냥 파랑
    transform: [{ scale: pressed ? 0.98 : 1 }]      // 눌리면 살짝 작아짐
  })}
>
  <Text>최신 버튼</Text>
</Pressable>
```

---

## 4. 결론

*   **새로 만든다면?** 👉 무조건 **`Pressable`**을 추천합니다.
*   **기존 코드는?** 👉 `TouchableOpacity`도 충분히 훌륭하므로 굳이 바꿀 필요는 없습니다.
