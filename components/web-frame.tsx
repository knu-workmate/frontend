import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';

// 웹에서만 앱 전체를 가운데 정렬된 최대 430px 폭 컨테이너로 감싼다. (네이티브에서는 그대로 통과)
export function WebFrame({ children }: { children: React.ReactNode }) {
  if (Platform.OS !== 'web') return <>{children}</>;

  return (
    <View style={styles.outer}>
      <View style={styles.inner}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
  },
  inner: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
});
