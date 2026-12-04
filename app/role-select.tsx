import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DEMO_ACCOUNTS, IS_DEMO } from '../constants/config';
import { loginWithCredentials } from '../utils/auth';

export default function RoleSelectScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<'owner' | 'worker' | null>(null);
  const [demoLoading, setDemoLoading] = useState(false);

  // 데모 모드: 체험 계정으로 기존 로그인 로직 호출
  const handleDemoLogin = async (role: 'owner' | 'worker') => {
    const { email, password } = DEMO_ACCOUNTS[role];
    setDemoLoading(true);
    try {
      const nextRoute = await loginWithCredentials(email, password, role);
      router.replace(nextRoute);
    } catch (error: any) {
      console.log('체험 로그인 실패:', error?.message || error);
      Alert.alert('체험 로그인 실패', '잠시 후 다시 시도해주세요.');
    } finally {
      setDemoLoading(false);
    }
  };

  const showOwnerDemo = IS_DEMO && !!DEMO_ACCOUNTS.owner.email && !!DEMO_ACCOUNTS.owner.password;
  const showWorkerDemo = IS_DEMO && !!DEMO_ACCOUNTS.worker.email && !!DEMO_ACCOUNTS.worker.password;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>회원님은 어떤 분인가요?</Text>
        <Text style={styles.subtitle}>회원님의 주 역할을 선택해주세요</Text>

        <View style={styles.cardRow}>
          <TouchableOpacity
            style={[styles.card, selected === 'owner' && styles.cardSelected]}
            onPress={() => setSelected('owner')}
            activeOpacity={0.8}
          >
            <Ionicons
              name="briefcase-outline"
              size={32}
              color={selected === 'owner' ? '#2140DC' : '#888'}
            />

            <Text style={[styles.cardTitle, selected === 'owner' && styles.cardTitleSelected]}>
              사장님
            </Text>

            <Text style={styles.cardDesc}>
              가게를 운영하고{'\n'}직원들을 관리해요
            </Text>

            <View style={[styles.radio, selected === 'owner' && styles.radioSelected]}>
              {selected === 'owner' && <View style={styles.radioDot} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, selected === 'worker' && styles.cardSelected]}
            onPress={() => setSelected('worker')}
            activeOpacity={0.8}
          >
            <Ionicons
              name="person-outline"
              size={32}
              color={selected === 'worker' ? '#2140DC' : '#888'}
            />

            <Text style={[styles.cardTitle, selected === 'worker' && styles.cardTitleSelected]}>
              알바생
            </Text>

            <Text style={styles.cardDesc}>
              아르바이트 일정을{'\n'}관리해요
            </Text>

            <View style={[styles.radio, selected === 'worker' && styles.radioSelected]}>
              {selected === 'worker' && <View style={styles.radioDot} />}
            </View>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.nextBtn, !selected && { backgroundColor: '#BDBDBD' }]}
          disabled={!selected}
          activeOpacity={0.8}
          onPress={() => router.push({ pathname: '/signup', params: { role: selected } })}
        >
          <Text style={styles.nextBtnText}>다음</Text>
        </TouchableOpacity>

        {(showOwnerDemo || showWorkerDemo) && (
          <View style={styles.demoRow}>
            {showOwnerDemo && (
              <TouchableOpacity
                style={styles.demoBtn}
                disabled={demoLoading}
                activeOpacity={0.8}
                onPress={() => handleDemoLogin('owner')}
              >
                {demoLoading ? (
                  <ActivityIndicator color="#2140DC" />
                ) : (
                  <Text style={styles.demoBtnText}>사장님으로 체험</Text>
                )}
              </TouchableOpacity>
            )}
            {showWorkerDemo && (
              <TouchableOpacity
                style={styles.demoBtn}
                disabled={demoLoading}
                activeOpacity={0.8}
                onPress={() => handleDemoLogin('worker')}
              >
                {demoLoading ? (
                  <ActivityIndicator color="#2140DC" />
                ) : (
                  <Text style={styles.demoBtnText}>알바생으로 체험</Text>
                )}
              </TouchableOpacity>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 30,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111111',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 40,
  },

  cardRow: {
    width: '100%',
    flexDirection: 'row',
    gap: 16,
    marginBottom: 40,
  },

  card: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },

  cardSelected: {
    borderColor: '#2140DC',
    backgroundColor: '#F0F4FF',
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#888888',
  },

  cardTitleSelected: {
    color: '#2140DC',
  },

  cardDesc: {
    fontSize: 12,
    color: '#AAAAAA',
    textAlign: 'center',
    lineHeight: 18,
  },

  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#BDBDBD',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },

  radioSelected: {
    borderColor: '#2140DC',
  },

  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#2140DC',
  },

  nextBtn: {
    width: '100%',
    height: 52,
    backgroundColor: '#2140DC',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  nextBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  demoRow: {
    width: '100%',
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },

  demoBtn: {
    flex: 1,
    height: 48,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#2140DC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  demoBtnText: {
    color: '#2140DC',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
