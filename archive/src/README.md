# Archive - src 폴더

이 폴더는 Expo Router로 마이그레이션하면서 더 이상 사용하지 않는 `src/` 폴더의 파일들을 보관합니다.

## 이동된 파일들

### screens/
다음 화면 파일들은 `app/` 폴더로 이동되었습니다:

#### board/
- `InformationBoardDetail.js` → `app/board/information/[id].js`
- `InformationBoardFull.js` → `app/board/information/full.js`
- `NoticeBoardDetail.js` → `app/board/notice/[id].js`
- `NoticeBoardFull.js` → `app/board/notice/full.js`

**참고**: `InformationBoard.js`와 `NoticeBoard.js`는 `Board` 컴포넌트에서 사용하므로 `src/screens/board/`에 유지됩니다.

#### dashboard/
- `AlertsScreen.js` → `app/dashboard/alerts.js`
- `OverviewScreen.js` → `app/dashboard/overview.js`

#### students/
- `RosterScreen.js` → `app/students/roster.js`
- `SupportScreen.js` → `app/students/support.js`

#### schedule/
- `CalendarScreen.js` → `app/schedule/calendar.js`
- `RoomsScreen.js` → `app/schedule/rooms.js`

#### settings/
- `NotificationsScreen.js` → `app/settings/notifications.js`
- `ProfileScreen.js` → `app/settings/profile.js`

#### 기타 화면
- `HomeScreen.js` → `app/(tabs)/index.js`
- `LoginScreen.js` → `app/(auth)/login.js`
- `WS_HomeScreen.js` → `app/(tabs)/index.js`, `app/(tabs)/profile.js`
- `WS_StudyScreen.js` → `app/(tabs)/study.js`
- `StudyScreen.js` → 사용 안 함 (삭제 가능)

### 빈 폴더들
- `api/` - 비어있음
- `constants/` - 비어있음
- `store/` - 비어있음
- `utils/` - 비어있음

## 현재 사용 중인 src/ 파일들

다음 파일들은 여전히 사용 중이므로 `src/` 폴더에 유지됩니다:

### components/
- 모든 컴포넌트 파일들 (Header, Board, Menu, Notification 등)

### screens/ (일부만 유지)
- `board/InformationBoard.js` - Board 컴포넌트에서 사용
- `board/NoticeBoard.js` - Board 컴포넌트에서 사용
- `notifications/` - Notification 컴포넌트에서 사용

### 기타
- `context/AuthContext.js`
- `data/` - 모든 데이터 파일들
- `hooks/` - 모든 훅 파일들
- `styles/globalStyles.js`

