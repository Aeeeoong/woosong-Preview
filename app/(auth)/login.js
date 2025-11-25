import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../src/context/AuthContext';
import { FormInput } from '../../src/components/ui/FormInputs';
import { palette } from '../../src/styles/globalStyles';

export default function LoginScreen() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('알림', '이메일과 비밀번호를 입력해주세요.');
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      // 로그인 후 탭 화면으로 이동
      router.replace('/(tabs)');
    } else {
      Alert.alert('로그인 실패', result.error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>로그인 화면</Text>
      
      <View style={styles.form}>
        <FormInput
          label="이메일"
          value={email}
          onChangeText={setEmail}
          placeholder="이메일 입력"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <FormInput
          label="비밀번호"
          value={password}
          onChangeText={setPassword}
          placeholder="비밀번호 입력"
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonLabel}>로그인</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]}
          onPress={() => router.push('/(auth)/signup')}
        >
          <Text style={[styles.buttonLabel, styles.secondaryButtonLabel]}>회원가입</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  form: {
    width: '100%',
    gap: 16,
  },
  button: {
    backgroundColor: palette.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.onPrimary,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    marginTop: 0,
    borderWidth: 1,
    borderColor: palette.primary,
  },
  secondaryButtonLabel: {
    color: palette.primary,
  },
});
