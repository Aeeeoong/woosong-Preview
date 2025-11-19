# StatusBar 컴포넌트 설명

## 📋 StatusBar란?

`StatusBar`는 React Native/Expo에서 **상태바의 스타일을 제어**하는 컴포넌트입니다.

> ⚠️ **중요**: StatusBar는 배터리, 와이파이 강도 등의 **정보를 가져오지 않습니다**. 단지 상태바의 **외관(색상, 투명도 등)을 제어**할 뿐입니다.

---

## 현재 프로젝트에서의 사용

```javascript
// App.js
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <AppSafeAreaContainer>
      <StatusBar style="auto" />
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AppSafeAreaContainer>
  );
}
```

### `style="auto"`의 의미

- **iOS**: 다크 모드일 때는 어두운 텍스트, 라이트 모드일 때는 밝은 텍스트
- **Android**: 시스템 기본값 사용

---

## StatusBar를 사용하지 않으면?

### 기본 동작

**StatusBar 컴포넌트를 사용하지 않아도 앱은 정상적으로 작동합니다.** 

> 💡 **핵심 이해**: 
> - **OS가 기본으로 제공하는 상태바**는 항상 표시됩니다 (배터리, 시간, 신호 등)
> - **StatusBar 컴포넌트**는 그 상태바의 **스타일(색상, 투명도 등)을 제어**하거나 **숨기는 용도**로 사용합니다
> - StatusBar 컴포넌트를 사용하지 않아도 상태바는 여전히 표시되며, 시스템 기본 스타일이 적용됩니다

```javascript
// StatusBar 없이 사용
export default function App() {
  return (
    <AppSafeAreaContainer>
      {/* <StatusBar style="auto" /> ← 이 줄을 제거해도 앱은 작동함 */}
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AppSafeAreaContainer>
  );
}
```

### 플랫폼별 기본 동작

#### iOS

- **상태바는 여전히 표시됩니다** (StatusBar는 스타일만 제어)
- 시스템 기본값 사용:
  - 라이트 모드: 어두운 텍스트
  - 다크 모드: 밝은 텍스트
- 앱이 크래시되거나 오류가 발생하지 않습니다

#### Android

- **상태바는 여전히 표시됩니다**
- 시스템 기본값 사용:
  - 테마에 따라 자동으로 결정됨
  - `app.json`의 설정이 적용될 수 있음
- 앱이 크래시되거나 오류가 발생하지 않습니다

#### Web

- 브라우저의 주소창이 상태바 역할을 합니다
- StatusBar는 웹에서는 거의 영향을 주지 않습니다

### 차이점 비교

| 상황 | StatusBar 사용 | StatusBar 미사용 |
|------|---------------|-----------------|
| 앱 작동 | ✅ 정상 작동 | ✅ 정상 작동 |
| 상태바 표시 | ✅ 표시됨 | ✅ 표시됨 |
| 상태바 스타일 제어 | ✅ 가능 | ❌ 불가능 (시스템 기본값) |
| 다크 모드 대응 | ✅ 커스터마이징 가능 | ⚠️ 시스템 기본값만 |
| 앱 크래시 | ❌ 없음 | ❌ 없음 |

### 실제 예시

#### 예시 1: StatusBar 사용

```javascript
// App.js
<StatusBar style="light" />

// 결과:
// - iOS: 밝은 텍스트 (어두운 배경용)
// - Android: 밝은 텍스트
```

#### 예시 2: StatusBar 미사용

```javascript
// App.js
// <StatusBar /> 없음

// 결과:
// - iOS: 시스템 기본값 (다크/라이트 모드에 따라 자동)
// - Android: 시스템 기본값
// - 앱은 정상 작동하지만 스타일 제어 불가
```

### 언제 StatusBar를 사용해야 하나?

#### ✅ StatusBar를 사용해야 하는 경우

1. **다크 모드/라이트 모드에 맞춰 상태바 색상을 변경**하고 싶을 때
   ```javascript
   <StatusBar style="auto" /> // 자동으로 다크/라이트 모드에 맞춤
   ```

2. **특정 화면에서 상태바를 숨기고** 싶을 때
   ```javascript
   <StatusBar hidden={true} /> // 상태바 숨기기
   ```

3. **상태바를 투명하게** 만들고 싶을 때 (Android)
   ```javascript
   <StatusBar translucent={true} />
   ```

4. **앱 전체의 일관된 상태바 스타일**을 유지하고 싶을 때

#### ⚠️ StatusBar를 사용하지 않아도 되는 경우

1. **시스템 기본값으로 충분한 경우**
2. **상태바 스타일을 신경 쓰지 않는 경우**
3. **간단한 프로토타입이나 테스트 앱**

### 💡 올바른 이해

**StatusBar 컴포넌트의 역할:**
- OS가 기본으로 제공하는 상태바는 **항상 존재**합니다
- StatusBar 컴포넌트는 그 상태바의 **스타일을 제어**하거나 **숨기는 용도**입니다
- 대부분의 경우 **앱 전체에서 일관된 스타일**을 위해 사용하지만, **특정 화면에서만 숨기거나 스타일을 변경**할 수도 있습니다

**실제 사용 패턴:**

```javascript
// 패턴 1: 앱 전체에서 일관된 스타일 (가장 일반적)
// App.js
export default function App() {
  return (
    <>
      <StatusBar style="auto" /> {/* 앱 전체에 적용 */}
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </>
  );
}

// 패턴 2: 특정 화면에서만 숨기기
// FullScreenVideo.js
export default function FullScreenVideo() {
  return (
    <>
      <StatusBar hidden={true} /> {/* 이 화면에서만 숨김 */}
      <VideoPlayer />
    </>
  );
}

// 패턴 3: 특정 화면에서만 스타일 변경
// DarkScreen.js
export default function DarkScreen() {
  return (
    <>
      <StatusBar style="light" /> {/* 이 화면에서만 밝은 텍스트 */}
      <View style={{ backgroundColor: '#000' }}>...</View>
    </>
  );
}
```

### 주의사항

#### 1. SafeArea와의 관계

StatusBar를 사용하지 않아도 `SafeAreaProvider`와 `useSafeAreaInsets`는 정상 작동합니다.

```javascript
// StatusBar 없이도 SafeArea는 작동함
<SafeAreaProvider>
  <AppSafeAreaContainer>
    {/* <StatusBar /> 없어도 됨 */}
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  </AppSafeAreaContainer>
</SafeAreaProvider>
```

#### 2. app.json 설정

Expo 프로젝트에서는 `app.json`에서도 상태바를 설정할 수 있습니다:

```json
{
  "expo": {
    "android": {
      "statusBar": {
        "barStyle": "light-content",
        "backgroundColor": "#000000"
      }
    },
    "ios": {
      "statusBar": {
        "barStyle": "dark-content"
      }
    }
  }
}
```

이 경우 StatusBar 컴포넌트를 사용하지 않아도 `app.json`의 설정이 적용됩니다.

#### 3. 화면별로 다른 스타일

여러 화면에서 다른 StatusBar 스타일을 사용하려면 각 화면에서 StatusBar를 사용해야 합니다:

```javascript
// HomeScreen.js
import { StatusBar } from 'expo-status-bar';

export default function HomeScreen() {
  return (
    <>
      <StatusBar style="light" />
      <View>...</View>
    </>
  );
}

// SettingsScreen.js
export default function SettingsScreen() {
  return (
    <>
      <StatusBar style="dark" />
      <View>...</View>
    </>
  );
}
```

---

## StatusBar가 할 수 있는 것

### 1. 상태바 스타일 제어

```javascript
// iOS: 상태바 텍스트 색상
<StatusBar style="light" />  // 밝은 텍스트 (어두운 배경용)
<StatusBar style="dark" />   // 어두운 텍스트 (밝은 배경용)
<StatusBar style="auto" />   // 자동 (시스템 설정 따라감)

// Android: 상태바 배경색
<StatusBar backgroundColor="#000000" />
<StatusBar translucent={true} />  // 투명하게
```

### 2. 상태바 표시/숨김

```javascript
<StatusBar hidden={true} />  // 상태바 숨기기
<StatusBar hidden={false} /> // 상태바 표시
```

### 3. 애니메이션

```javascript
<StatusBar barStyle="light-content" animated={true} />
```

---

## StatusBar가 할 수 없는 것

### ❌ 배터리 정보 가져오기
### ❌ 와이파이 강도 가져오기
### ❌ 신호 강도 가져오기
### ❌ 시간 표시 제어
### ❌ 알림 아이콘 제어

**이런 정보들은 OS가 자동으로 표시하며, 앱에서 직접 제어할 수 없습니다.**

---

## 실제 디바이스 정보를 가져오려면?

배터리, 와이파이 강도 등의 정보를 가져오려면 **별도의 라이브러리**가 필요합니다.

### 1. 배터리 정보

#### 방법 1: expo-battery (Expo 프로젝트)

```bash
npx expo install expo-battery
```

```javascript
import * as Battery from 'expo-battery';

// 배터리 레벨 가져오기
const batteryLevel = await Battery.getBatteryLevelAsync();
console.log(`배터리: ${batteryLevel * 100}%`);

// 배터리 상태 확인
const batteryState = await Battery.getBatteryStateAsync();
console.log(batteryState); // 'charging', 'unplugged', 'full' 등

// 실시간 모니터링
Battery.addBatteryLevelListener(({ batteryLevel }) => {
  console.log(`배터리: ${batteryLevel * 100}%`);
});
```

#### 방법 2: react-native-device-info

```bash
npm install react-native-device-info
```

```javascript
import DeviceInfo from 'react-native-device-info';

// 배터리 레벨 (Android만)
const batteryLevel = await DeviceInfo.getBatteryLevel();
```

### 2. 와이파이/네트워크 정보

#### 방법 1: @react-native-community/netinfo

```bash
npm install @react-native-community/netinfo
```

```javascript
import NetInfo from '@react-native-community/netinfo';

// 네트워크 상태 확인
const state = await NetInfo.fetch();
console.log('연결 타입:', state.type); // 'wifi', 'cellular', 'none' 등
console.log('연결됨:', state.isConnected);

// 실시간 모니터링
const unsubscribe = NetInfo.addEventListener(state => {
  console.log('연결 상태 변경:', state.isConnected);
  console.log('타입:', state.type);
  
  if (state.type === 'wifi') {
    console.log('SSID:', state.details.ssid);
    console.log('BSSID:', state.details.bSSID);
  }
});
```

#### 방법 2: expo-network (Expo 프로젝트)

```bash
npx expo install expo-network
```

```javascript
import * as Network from 'expo-network';

// 네트워크 상태
const networkState = await Network.getNetworkStateAsync();
console.log('연결됨:', networkState.isConnected);
console.log('타입:', networkState.type);

// IP 주소
const ipAddress = await Network.getIpAddressAsync();
console.log('IP:', ipAddress);
```

### 3. 신호 강도 (셀룰러)

```javascript
import NetInfo from '@react-native-community/netinfo';

const state = await NetInfo.fetch();
if (state.type === 'cellular') {
  console.log('신호 강도:', state.details.cellularGeneration); // '2g', '3g', '4g', '5g'
  console.log('통신사:', state.details.carrier);
}
```

---

## StatusBar vs 실제 디바이스 정보

### StatusBar (expo-status-bar)

```javascript
// ✅ 할 수 있는 것
<StatusBar style="light" />        // 상태바 텍스트 색상
<StatusBar hidden={true} />        // 상태바 숨기기
<StatusBar translucent={true} />    // 투명하게

// ❌ 할 수 없는 것
// 배터리 레벨 가져오기
// 와이파이 강도 가져오기
// 신호 강도 가져오기
```

### 디바이스 정보 라이브러리

```javascript
// ✅ 할 수 있는 것
import * as Battery from 'expo-battery';
const level = await Battery.getBatteryLevelAsync(); // 배터리 레벨

import NetInfo from '@react-native-community/netinfo';
const state = await NetInfo.fetch(); // 네트워크 정보
```

---

## 실제 사용 예시

### 예시 1: 배터리 레벨 표시하기

```javascript
// src/components/BatteryIndicator.js
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Battery from 'expo-battery';

export default function BatteryIndicator() {
  const [batteryLevel, setBatteryLevel] = useState(null);

  useEffect(() => {
    // 초기 배터리 레벨 가져오기
    Battery.getBatteryLevelAsync().then(level => {
      setBatteryLevel(level);
    });

    // 배터리 레벨 변경 감지
    const subscription = Battery.addBatteryLevelListener(({ batteryLevel }) => {
      setBatteryLevel(batteryLevel);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  if (batteryLevel === null) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        배터리: {Math.round(batteryLevel * 100)}%
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 8,
  },
  text: {
    fontSize: 14,
  },
});
```

### 예시 2: 와이파이 연결 상태 표시하기

```javascript
// src/components/NetworkIndicator.js
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import NetInfo from '@react-native-community/netinfo';

export default function NetworkIndicator() {
  const [networkState, setNetworkState] = useState(null);

  useEffect(() => {
    // 초기 네트워크 상태 가져오기
    NetInfo.fetch().then(state => {
      setNetworkState(state);
    });

    // 네트워크 상태 변경 감지
    const unsubscribe = NetInfo.addEventListener(state => {
      setNetworkState(state);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  if (!networkState) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {networkState.isConnected 
          ? `연결됨 (${networkState.type})` 
          : '연결 안 됨'}
      </Text>
      {networkState.type === 'wifi' && (
        <Text style={styles.text}>
          SSID: {networkState.details.ssid}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 8,
  },
  text: {
    fontSize: 14,
  },
});
```

---

## 요약

### StatusBar (expo-status-bar)

| 기능 | 가능 여부 |
|------|----------|
| 상태바 스타일 제어 | ✅ 가능 |
| 상태바 숨기기/표시 | ✅ 가능 |
| 배터리 정보 가져오기 | ❌ 불가능 |
| 와이파이 강도 가져오기 | ❌ 불가능 |
| 신호 강도 가져오기 | ❌ 불가능 |

### 디바이스 정보를 가져오려면

1. **배터리**: `expo-battery` 또는 `react-native-device-info`
2. **네트워크/와이파이**: `@react-native-community/netinfo` 또는 `expo-network`
3. **기타 디바이스 정보**: `react-native-device-info`

### 핵심 포인트

- **StatusBar는 상태바의 외관만 제어**합니다.
- **디바이스 정보는 별도 라이브러리**가 필요합니다.
- **OS가 자동으로 표시하는 정보**(배터리, 와이파이 아이콘 등)는 앱에서 직접 제어할 수 없습니다.

---

## 추가 리소스

- [Expo StatusBar 문서](https://docs.expo.dev/versions/latest/sdk/status-bar/)
- [Expo Battery 문서](https://docs.expo.dev/versions/latest/sdk/battery/)
- [React Native NetInfo 문서](https://github.com/react-native-netinfo/react-native-netinfo)
- [React Native Device Info 문서](https://github.com/react-native-device-info/react-native-device-info)

