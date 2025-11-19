# 🐣 신입 개발자를 위한 Tab Bar Props 가이드

React Navigation(Expo Router)의 `Tabs`를 다룰 때 가장 자주 쓰이는 설정들을 **쉽게** 정리했습니다.
이 문서는 "내가 원하는 디자인을 만들려면 어떤 속성을 건드려야 할까?"에 대한 답을 줍니다.

---

## 🎨 1. 디자인 꾸미기 (Styling)

탭 바의 모양, 색상, 위치 등을 바꿀 때 사용하는 속성들입니다.

### `tabBarStyle` (탭 바 전체 틀)
**"화면 하단에 있는 긴 막대기 전체를 꾸밉니다."**
- **설명**: 탭 바의 배경색, 높이, 그림자, 테두리 등을 설정합니다.
- **자주 쓰는 설정**:
  - `height`: 막대기의 높이를 조절합니다.
  - `backgroundColor`: 막대기의 배경색을 바꿉니다.
  - `borderTopWidth: 0`: 탭 바 위쪽의 얇은 선을 없앱니다. (깔끔하게 만들 때 필수!)
  - `position: 'absolute'`: 탭 바를 공중에 띄웁니다. (플로팅 디자인할 때 사용)
  - `borderRadius`: 모서리를 둥글게 깎습니다.

### `tabBarItemStyle` (버튼 하나하나의 틀)
**"홈, 메뉴, 설정 등 각 버튼을 감싸는 투명한 박스입니다."**
- **설명**: 아이콘과 글자(라벨)가 들어있는 각 버튼 영역의 정렬이나 여백을 조절합니다.
- **자주 쓰는 설정**:
  - `justifyContent: 'center'`: 아이콘과 글자를 박스 정중앙에 오게 합니다.
  - `paddingVertical`: 박스 위아래에 여백을 줍니다.

### `tabBarLabelStyle` (글자 스타일)
**"'홈', '메뉴' 같은 글자(라벨)를 꾸밉니다."**
- **설명**: 글자의 크기, 굵기, 위치를 조절합니다.
- **자주 쓰는 설정**:
  - `fontSize`: 글자 크기.
  - `fontWeight`: 글자 굵기.
  - `marginTop`: 아이콘과 글자 사이가 너무 붙어있으면 이걸로 띄웁니다.

---

## ⚙️ 2. 기능 설정 (Configuration)

탭 바가 어떻게 동작하고 보일지를 결정합니다.

### `tabBarActiveTintColor` (선택된 색)
- **설명**: 현재 **보고 있는 탭**의 아이콘과 글자 색상입니다.
- **예시**: 보통 앱의 포인트 컬러(파란색 등)를 사용합니다.

### `tabBarInactiveTintColor` (안 선택된 색)
- **설명**: 선택되지 **않은** 나머지 탭들의 색상입니다.
- **예시**: 보통 회색을 많이 씁니다.

### `tabBarShowLabel` (글자 보이기/숨기기)
- **설명**: 아이콘 밑에 글자를 보여줄지 말지 결정합니다.
- **값**: `true`(보임) 또는 `false`(숨김)

### `headerShown` (헤더 보이기/숨기기)
- **설명**: 화면 맨 위의 제목 줄(헤더)을 보여줄지 결정합니다.
- **팁**: 요즘 앱들은 커스텀 헤더를 많이 써서 보통 `false`로 두고 숨깁니다.

---

## 📝 3. 실전 예시 (따라해 보세요)

"공중에 떠 있고, 둥글둥글하며, 아이콘과 글자가 중앙에 예쁘게 정렬된 탭 바"를 만드는 코드입니다.

```javascript
<Tabs
  screenOptions={{
    // 1. 전체 틀 꾸미기
    tabBarStyle: {
      height: 70,                 // 높이는 70
      backgroundColor: '#ffffff', // 배경은 흰색
      borderRadius: 20,           // 모서리는 둥글게
      position: 'absolute',       // 공중에 띄우기 (플로팅)
      borderTopWidth: 0,          // 위쪽 선 없애기
      // ... 그림자 설정들
    },
    
    // 2. 버튼 내부 정렬
    tabBarItemStyle: {
      justifyContent: 'center',   // 내용물을 중앙으로
      paddingVertical: 5,         // 위아래 여백 조금
    },
    
    // 3. 글자 스타일
    tabBarLabelStyle: {
      fontSize: 12,               // 글자 크기 12
      marginTop: 2,               // 아이콘이랑 2만큼 띄우기
    },
    
    // 4. 색상 지정
    tabBarActiveTintColor: '#2563ff', // 선택되면 파란색
    tabBarInactiveTintColor: '#8e8e93', // 아니면 회색
    
    // 5. 기타
    headerShown: false,           // 기본 헤더 숨김
  }}
>
  {/* 여기에 탭 화면들이 들어갑니다 */}
</Tabs>
```

## 💡 꿀팁: 수직 중앙 정렬이 안 될 때?

초보자가 가장 많이 겪는 문제입니다. 아이콘이랑 글자가 위나 아래로 쏠려 보인다면 이 3가지를 확인하세요!

1.  **`tabBarItemStyle`**에 `justifyContent: 'center'`가 있나요? (중앙 정렬의 핵심!)
2.  **`tabBarStyle`**에 불필요한 `padding`이 남아있지 않나요? (패딩을 0으로 만들어보세요)
3.  **`tabBarLabelStyle`**의 `marginTop`으로 미세 조정을 해보셨나요?
