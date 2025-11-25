import { createContext, useState, useContext, useEffect } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // 로딩 상태 추가

  // 앱 시작 시 로그인 상태 복원
  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('user_storage');
      if (storedUser) {
        // 여기서는 단순화를 위해 저장된 유저가 있으면 로그인 처리
        // 실제로는 토큰 유효성 검사 등이 필요함
        // setUser(JSON.parse(storedUser));
        // setIsLoggedIn(true);
      }
    } catch (e) {
      console.error('Failed to load user', e);
    } finally {
      setIsLoading(false); // 로딩 완료
    }
  };

  // 회원가입 (정보 저장)
  const signup = async (userData) => {
    try {
      // 실제로는 서버에 보내야 하지만, 여기서는 로컬에 저장
      await AsyncStorage.setItem('user_storage', JSON.stringify(userData));
      console.log('User registered:', userData);
      return { success: true };
    } catch (e) {
      console.error('Signup failed', e);
      return { success: false, error: e.message };
    }
  };

  // 로그인 (정보 대조)
  const login = async (email, password) => {
    try {
      const storedUserJson = await AsyncStorage.getItem('user_storage');
      if (!storedUserJson) {
        return { success: false, error: '등록된 회원이 없습니다.' };
      }

      const storedUser = JSON.parse(storedUserJson);
      
      if (storedUser.email === email && storedUser.password === password) {
        setUser(storedUser);
        setIsLoggedIn(true);
        return { success: true };
      } else {
        return { success: false, error: '이메일 또는 비밀번호가 일치하지 않습니다.' };
      }
    } catch (e) {
      console.error('Login failed', e);
      return { success: false, error: e.message };
    }
  };

  const logout = async () => {
    setIsLoggedIn(false);
    setUser(null);
    // 로그아웃 시 저장된 정보는 유지 (다음 로그인을 위해)
    // await AsyncStorage.removeItem('user_storage'); 
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout, signup, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
