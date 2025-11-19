import { useCallback } from 'react';
import { Linking, Alert } from 'react-native';
import { useRouter } from 'expo-router';

/**
 * 홈/대시보드 등에서 사용하는 퀵 링크 액션 로직을 모듈화한 커스텀 훅.
 *
 * 책임 분리 포인트:
 * - 컴포넌트(UI)는 UI 렌더링에만 집중한다.
 * - URL 열기, 스크린 이동, 예외 처리 등의 비즈니스 로직을 훅으로 빼면 SOLID의 SRP와 DI 원칙을 만족한다.
 */
export function useQuickLinkActions({ onError }) {
  const router = useRouter();

  /**
   * 외부 URL이 열리는지 먼저 검증한 뒤 브라우저/인앱브라우저를 호출한다.
   * - Linking.canOpenURL은 기기에서 처리가 가능한지 확인한다.
   * - 예외가 발생하면 onError 콜백으로 알려 UI가 토스트 등을 띄울 수 있다.
   */
  const openExternalUrl = useCallback(
    async (url) => {
      try {
        const supported = await Linking.canOpenURL(url);
        if (!supported) {
          throw new Error('UNSUPPORTED_URL');
        }
        await Linking.openURL(url);
      } catch (error) {
        // 개발 단계에서는 Alert로도 알려주고, 상위에서 전달된 처리(onError)를 호출한다.
        onError?.('외부 링크를 열 수 없어요.');
        if (__DEV__) {
          Alert.alert('링크 열기 실패', `${url} 링크를 열 수 없습니다.`);
        }
      }
    },
    [onError]
  );

  /**
   * 내비게이션 이동을 담당한다.
   * - screen 문자열을 경로로 변환하여 이동한다.
   * - screen/params 구조를 사용하면 향후 딥링크나 파라미터 기반 이동도 대응 가능하다.
   */
  const goToScreen = useCallback(
    (screen, params) => {
      if (!screen) {
        onError?.('이동할 화면이 지정되지 않았어요.');
        return;
      }
      // 스크린 이름을 경로로 변환
      const screenToPath = {
        DashboardOverview: '/dashboard/overview',
        DashboardAlerts: '/dashboard/alerts',
        StudentRoster: '/students/roster',
        StudentSupport: '/students/support',
        ScheduleCalendar: '/schedule/calendar',
        ScheduleRooms: '/schedule/rooms',
        SettingsProfile: '/settings/profile',
        SettingsNotifications: '/settings/notifications',
        NoticeBoardFull: '/board/notice/full',
        InformationBoardFull: '/board/information/full',
      };
      const path = screenToPath[screen] || `/${screen.toLowerCase()}`;
      router.push({ pathname: path, params });
    },
    [router, onError]
  );

  /**
   * 캐러셀에서 넘겨주는 아이템을 해석해 적절한 액션을 수행한다.
   * - url 우선, 없는 경우 screen으로 분기한다.
   * - 두 값이 모두 없으면 에러 처리.
   */
  const handleQuickLinkPress = useCallback(
    (item) => {
      if (item?.url) {
        openExternalUrl(item.url);
        return;
      }
      if (item?.screen) {
        goToScreen(item.screen, item.params);
        return;
      }
      onError?.('연결할 경로가 설정되지 않았어요.');
    },
    [goToScreen, onError, openExternalUrl]
  );

  return {
    handleQuickLinkPress,
  };
}

export default useQuickLinkActions;

