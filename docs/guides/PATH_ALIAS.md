# 경로 Alias 가이드

프로젝트에 경로 alias가 설정되어 있어서 더 간단하게 import할 수 있습니다.

## 설정된 Alias

- `@` - 프로젝트 루트
- `@src` - `src/` 폴더
- `@components` - `src/components/`
- `@hooks` - `src/hooks/`
- `@context` - `src/context/`
- `@data` - `src/data/`
- `@styles` - `src/styles/`

**참고**: `@screens` alias는 제거되었습니다. Expo Router를 사용하므로 화면은 `app/` 폴더에 위치합니다.

## 사용 예시

### Before (상대 경로)
```javascript
import Header from '../../src/components/Header';
import { useAuth } from '../../src/context/AuthContext';
import { palette } from '../../src/styles/globalStyles';
import { QUICK_LINK_ITEMS } from '../../src/data/quickLinkItems';
```

### After (Alias 사용)
```javascript
import Header from '@components/Header';
import { useAuth } from '@context/AuthContext';
import { palette } from '@styles/globalStyles';
import { QUICK_LINK_ITEMS } from '@data/quickLinkItems';
```

## 장점

1. **가독성 향상**: 경로가 더 명확하고 읽기 쉬움
2. **유지보수 용이**: 파일 이동 시 상대 경로 수정 불필요
3. **일관성**: 프로젝트 전체에서 동일한 방식으로 import

## 설정 파일

- `babel.config.js` - Babel에서 경로 변환
- `metro.config.js` - Metro bundler에서 경로 해석
- `jsconfig.json` - IDE 자동완성 지원

## 주의사항

- 앱을 재시작해야 변경사항이 적용됩니다: `npm start` 또는 `expo start`
- 기존 상대 경로도 계속 작동하지만, 새로 작성하는 코드는 alias를 사용하는 것을 권장합니다.

