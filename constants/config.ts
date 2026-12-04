import { Platform } from 'react-native';

// EXPO_PUBLIC_* 값은 빌드 시 인라인되므로 process.env.EXPO_PUBLIC_XXX 형태로 직접 참조해야 한다.
const DEFAULT_API_URL = 'http://douzonesumin.kro.kr:8082';

// 끝의 슬래시는 제거해서 경로를 붙일 때 '//'가 생기지 않게 한다.
export const API_URL = (process.env.EXPO_PUBLIC_API_URL || DEFAULT_API_URL).replace(/\/+$/, '');

// API 경로 결합 (path 앞의 슬래시 유무와 상관없이 동작)
export const apiUrl = (path: string) => `${API_URL}${path.startsWith('/') ? '' : '/'}${path}`;

export const IS_WEB = Platform.OS === 'web';

// 포트폴리오 시연용 데모 모드
export const IS_DEMO = process.env.EXPO_PUBLIC_DEMO === 'true';

export const DEMO_ACCOUNTS = {
  owner: {
    email: process.env.EXPO_PUBLIC_DEMO_OWNER_EMAIL ?? '',
    password: process.env.EXPO_PUBLIC_DEMO_OWNER_PASSWORD ?? '',
  },
  worker: {
    email: process.env.EXPO_PUBLIC_DEMO_STAFF_EMAIL ?? '',
    password: process.env.EXPO_PUBLIC_DEMO_STAFF_PASSWORD ?? '',
  },
};

// 체험 계정 이메일인지 확인 (값이 비어 있으면 항상 false)
export const isDemoEmail = (email: string) => {
  const target = email.trim().toLowerCase();
  return (
    !!target &&
    Object.values(DEMO_ACCOUNTS).some((account) => account.email.trim().toLowerCase() === target)
  );
};
