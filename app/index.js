import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';

/**
 * 루트 인덱스 페이지
 * 로그인 상태에 따라 적절한 화면으로 리다이렉트
 */
export default function Index() {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Redirect href="/(tabs)" />;
}
