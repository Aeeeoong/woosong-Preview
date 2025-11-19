# Archive 폴더

이 폴더는 더 이상 사용하지 않는 코드를 보관하는 곳입니다.

## 포함된 파일들

### navigation/
- `RootNavigator.js` - React Navigation Stack 기반 루트 네비게이터
- `MainTab.js` - React Navigation Bottom Tabs 기반 탭 네비게이터
- `AuthStack.js` - 인증 관련 스택 네비게이터

**이유**: Expo Router로 마이그레이션하면서 더 이상 사용하지 않습니다.

### src/
- 사용하지 않는 화면 파일들 (app/ 폴더로 이동됨)
- 빈 폴더들 (api, constants, store, utils)

**자세한 내용**: `src/README.md` 참고

**마이그레이션 날짜**: 2024년

**참고**: 
- 새로운 네비게이션 구조는 `app/` 폴더에 있습니다.
- 각 화면의 `_layout.js` 파일이 네비게이션 구조를 정의합니다.

