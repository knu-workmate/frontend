import { isDemoEmail } from '../constants/config';
import { apiRequest, publicRequest } from './api';
import { registerForPushNotificationsAsync } from './registerForPushNotifications';
import { saveAccessToken, setDemoSession } from './tokenStorage';

export type PostLoginRoute = '/(tabs)' | '/workplace-create' | '/workplace-join';

// 로그인 API 호출 → 토큰 저장 → 푸시 토큰 등록 → 이동할 화면 결정
export async function loginWithCredentials(
  email: string,
  password: string,
  role?: string
): Promise<PostLoginRoute> {
  const result = await publicRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  await saveAccessToken(result.accessToken);
  await setDemoSession(isDemoEmail(email));
  console.log('로그인 성공, 토큰 저장 완료');

  try {
    await registerForPushNotificationsAsync();
    console.log('로그인 직후 Expo Push Token 등록 시도 완료');
  } catch (pushError: any) {
    console.log(
      '로그인은 성공했지만 Expo Push Token 등록 실패:',
      pushError?.message || pushError
    );
  }

  try {
    const workplaceInfo = await apiRequest('/workplace/info');

    if (
      workplaceInfo?.id ||
      workplaceInfo?.workplaceId ||
      workplaceInfo?.name ||
      workplaceInfo?.workplaceName
    ) {
      return '/(tabs)';
    }
  } catch (error: any) {
    console.log('사업장 정보 없음:', error?.message || error);
  }

  return role === 'owner' ? '/workplace-create' : '/workplace-join';
}
