import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const ACCESS_TOKEN_KEY = 'accessToken';
const DEMO_SESSION_KEY = 'demoSession';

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
    webStorage()?.removeItem(DEMO_SESSION_KEY);
    return;
  }
  await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  await SecureStore.deleteItemAsync(DEMO_SESSION_KEY);
};

// 체험(데모) 계정으로 로그인한 세션인지 표시 (로그아웃 시 토큰과 함께 삭제됨)
export const setDemoSession = async (isDemo: boolean) => {
  if (Platform.OS === 'web') {
    if (isDemo) webStorage()?.setItem(DEMO_SESSION_KEY, '1');
    else webStorage()?.removeItem(DEMO_SESSION_KEY);
    return;
  }
  if (isDemo) await SecureStore.setItemAsync(DEMO_SESSION_KEY, '1');
  else await SecureStore.deleteItemAsync(DEMO_SESSION_KEY);
};

export const isDemoSession = async () => {
  if (Platform.OS === 'web') return webStorage()?.getItem(DEMO_SESSION_KEY) === '1';
  return (await SecureStore.getItemAsync(DEMO_SESSION_KEY)) === '1';
};
