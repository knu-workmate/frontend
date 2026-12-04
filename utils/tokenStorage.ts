import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const ACCESS_TOKEN_KEY = 'accessToken';

// 웹은 SecureStore를 지원하지 않으므로 localStorage 사용 (정적 렌더링 시에는 없을 수 있음)
const webStorage = () => (typeof localStorage !== 'undefined' ? localStorage : null);

// access token 저장
export const saveAccessToken = async (token: string) => {
  if (Platform.OS === 'web') {
    webStorage()?.setItem(ACCESS_TOKEN_KEY, token);
    return;
  }
  await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token);
};

// access token 가져오기
export const getAccessToken = async () => {
  if (Platform.OS === 'web') {
    return webStorage()?.getItem(ACCESS_TOKEN_KEY) ?? null;
  }
  return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
};

// 토큰 삭제 (로그아웃)
export const deleteAccessToken = async () => {
  if (Platform.OS === 'web') {
    webStorage()?.removeItem(ACCESS_TOKEN_KEY);
    return;
  }
  await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
};
