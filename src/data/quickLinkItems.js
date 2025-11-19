/**
 * 홈 화면 캐러셀에서 사용할 퀵 링크 아이템 목록.
 * - 실제 서비스 연결 시 여기 데이터를 API 결과로 교체하거나, 다른 모듈에서 import해 수정한다.
 * - id는 FlatList key로 사용되므로 고유해야 한다.
 */
export const QUICK_LINK_ITEMS = [
  {
    id: 'notice',
    title: '학사 공지',
    subtitle: '중요 공지사항을 확인하세요',
    icon: 'https://img.icons8.com/fluency/96/parse-from-clipboard.png',
    url: 'https://www.naver.com',
  },
  {
    id: 'schedule',
    title: '학사 일정표',
    subtitle: '이번 주 수업 일정을 살펴보세요',
    icon: 'https://img.icons8.com/fluency/96/calendar.png',
    screen: 'ScheduleCalendar',
  },
  {
    id: 'support',
    title: '학생 지원',
    subtitle: '학생 상담 및 지원센터 바로가기',
    icon: 'https://img.icons8.com/fluency/96/conference-call.png',
    url: 'https://www.daum.net',
  },
  {
    id: 'dashboard-overview',
    title: '학사 지표 요약',
    subtitle: '주요 학사 KPI를 한눈에 확인하세요',
    icon: 'https://img.icons8.com/fluency/96/combo-chart.png',
    screen: 'DashboardOverview',
  },
  {
    id: 'dashboard-alerts',
    title: '알림 센터',
    subtitle: '중요 알림과 공지를 모아서 확인',
    icon: 'https://img.icons8.com/fluency/96/appointment-reminders.png',
    screen: 'DashboardAlerts',
  },
  {
    id: 'student-roster',
    title: '학생 목록',
    subtitle: '학생 정보를 빠르게 조회합니다',
    icon: 'https://img.icons8.com/fluency/96/classroom.png',
    screen: 'StudentRoster',
  },
  {
    id: 'student-support',
    title: '학생 지원 요청',
    subtitle: '상담 및 지원 요청을 처리하세요',
    icon: 'https://img.icons8.com/fluency/96/helping-hand.png',
    screen: 'StudentSupport',
  },
  {
    id: 'schedule-rooms',
    title: '강의실 배정',
    subtitle: '강의실 배정을 빠르게 확인합니다',
    icon: 'https://img.icons8.com/fluency/96/training.png',
    screen: 'ScheduleRooms',
  },
  {
    id: 'settings-profile',
    title: '계정 설정',
    subtitle: '프로필 정보를 업데이트하세요',
    icon: 'https://img.icons8.com/fluency/96/user-male-circle.png',
    screen: 'SettingsProfile',
  },
  {
    id: 'settings-notifications',
    title: '알림 설정',
    subtitle: '알림 수신 환경을 관리합니다',
    icon: 'https://img.icons8.com/fluency/96/alarm.png',
    screen: 'SettingsNotifications',
  },
];

/**
 * 외부에서 데이터 구조를 참고할 수 있도록 타입 가이드를 주석으로 남긴다.
 *
 * QuickLinkItem = {
 *   id: string;
 *   title: string;
 *   subtitle: string;
 *   icon: string;          // 이미지 URL 혹은 require(...) 로컬 자원
 *   url?: string;          // 외부 링크로 이동할 때 사용
 *   screen?: string;       // 내비게이션 스크린 이름으로 이동할 때 사용
 * }
 */
