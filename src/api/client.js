/**
 * API Client Wrapper
 * 
 * 서버 통신을 위한 기본 클라이언트입니다.
 * fetch를 래핑하여 Base URL 설정, 공통 헤더, 에러 처리를 담당합니다.
 */

// 실제 서버 주소로 변경 필요 (예: 'https://api.woosong.ac.kr')
const BASE_URL = 'https://api.example.com'; 

/**
 * 기본 헤더 설정 (토큰 등이 필요하면 여기서 추가)
 */
const getHeaders = async () => {
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
  
  // TODO: AuthContext나 AsyncStorage에서 토큰을 가져와 추가
  // const token = await AsyncStorage.getItem('userToken');
  // if (token) {
  //   headers['Authorization'] = `Bearer ${token}`;
  // }

  return headers;
};

/**
 * API 요청 함수
 * @param {string} endpoint - API 엔드포인트 (예: '/users/login')
 * @param {Object} options - fetch 옵션 (method, body 등)
 */
export const apiClient = async (endpoint, options = {}) => {
  const url = `${BASE_URL}${endpoint}`;
  const headers = await getHeaders();

  const config = {
    ...options,
    headers: {
      ...headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    // 응답 상태가 성공(200-299)이 아닐 경우 에러 처리
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API Error: ${response.status}`);
    }

    // 내용이 없는 응답(204 No Content) 처리
    if (response.status === 204) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error(`[API] ${options.method || 'GET'} ${endpoint} failed:`, error);
    throw error;
  }
};

/**
 * 간편 사용을 위한 메서드별 래퍼
 */
export const api = {
  get: (endpoint) => apiClient(endpoint, { method: 'GET' }),
  post: (endpoint, body) => apiClient(endpoint, { method: 'POST', body: JSON.stringify(body) }),
  put: (endpoint, body) => apiClient(endpoint, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (endpoint) => apiClient(endpoint, { method: 'DELETE' }),
};
