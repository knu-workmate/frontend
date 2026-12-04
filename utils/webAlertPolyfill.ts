import { Alert, Platform } from 'react-native';

// react-native-web의 Alert.alert는 아무 동작도 하지 않아서(로그인 실패 안내, 로그아웃 확인 등이 안 보임)
// 웹에서만 window.alert / window.confirm으로 대체한다.
if (Platform.OS === 'web' && typeof window !== 'undefined') {
  Alert.alert = (title, message, buttons) => {
    const text = [title, message].filter(Boolean).join('\n\n');

    if (!buttons || buttons.length <= 1) {
      window.alert(text);
      buttons?.[0]?.onPress?.();
      return;
    }

    const cancel = buttons.find((b) => b.style === 'cancel');
    const action = buttons.find((b) => b !== cancel) ?? buttons[buttons.length - 1];

    if (window.confirm(text)) {
      action.onPress?.();
    } else {
      cancel?.onPress?.();
    }
  };
}
