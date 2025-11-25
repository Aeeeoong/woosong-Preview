import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../../src/context/AuthContext';
import { FormInput, FormRadioGroup, FormCheckbox, FormSelect } from '../../src/components/ui/FormInputs';

// 1. Zod 스키마 정의
const signupSchema = z.object({
  email: z.string().email('유효한 이메일 주소를 입력해주세요.'),
  password: z.string().min(6, '비밀번호는 최소 6자 이상이어야 합니다.'),
  confirmPassword: z.string(),
  name: z.string().min(2, '이름은 최소 2자 이상이어야 합니다.'),
  gender: z.enum(['male', 'female'], { errorMap: () => ({ message: '성별을 선택해주세요.' }) }),
  department: z.string().min(1, '학과를 선택해주세요.'),
  terms: z.literal(true, { errorMap: () => ({ message: '이용약관에 동의해주세요.' }) }),
}).refine((data) => data.password === data.confirmPassword, {
  message: '비밀번호가 일치하지 않습니다.',
  path: ['confirmPassword'],
});

export default function SignupScreen() {
  const { signup } = useAuth();
  const router = useRouter();
  
  // 2. useForm 훅 초기화
  const { control, handleSubmit, formState: { errors, isValid } } = useForm({
    resolver: zodResolver(signupSchema),
    mode: 'onBlur', // 포커스를 잃을 때 유효성 검사
  });

  // 3. 제출 핸들러
  const onSubmit = async (data) => {
    console.log('Form Data:', data);
    const result = await signup(data);

    if (result.success) {
      Alert.alert('회원가입 성공', `${data.name}님 환영합니다!`, [
        { text: '로그인하러 가기', onPress: () => router.back() }
      ]);
    } else {
      Alert.alert('회원가입 실패', result.error);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.title}>회원가입</Text>
        </View>

        <View style={styles.form}>
          {/* 이름 입력 */}
          <FormInput 
            label="이름"
            control={control}
            name="name"
            placeholder="홍길동"
            error={errors.name}
          />

          {/* 이메일 입력 */}
          <FormInput 
            label="이메일"
            control={control}
            name="email"
            placeholder="example@email.com"
            keyboardType="email-address"
            error={errors.email}
          />

          {/* 성별 선택 (Radio) */}
          <FormRadioGroup
            label="성별"
            control={control}
            name="gender"
            error={errors.gender}
          />

          {/* 학과 선택 (Select) */}
          <FormSelect
            label="학과"
            control={control}
            name="department"
            placeholder="학과를 선택해주세요"
            error={errors.department}
          />

          {/* 비밀번호 입력 */}
          <FormInput 
            label="비밀번호"
            control={control}
            name="password"
            placeholder="6자 이상 입력해주세요"
            secureTextEntry
            error={errors.password}
          />

          {/* 비밀번호 확인 입력 */}
          <FormInput 
            label="비밀번호 확인"
            control={control}
            name="confirmPassword"
            placeholder="비밀번호를 다시 입력해주세요"
            secureTextEntry
            error={errors.confirmPassword}
          />

          {/* 약관 동의 (Checkbox) */}
          <FormCheckbox
            label="[필수] 서비스 이용약관에 동의합니다."
            control={control}
            name="terms"
            error={errors.terms}
          />

          <TouchableOpacity 
            style={[styles.submitButton, !isValid && styles.submitButtonDisabled]}
            onPress={handleSubmit(onSubmit)}
            // disabled={!isValid} // UX상 버튼은 활성화두고 누를때 피드백 주는게 나을수도 있지만, 여기선 비활성화 처리
          >
            <Text style={styles.submitButtonText}>가입하기</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 20,
  },
  backButton: {
    marginRight: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  form: {
    gap: 20,
  },
  submitButton: {
    backgroundColor: '#2563ff',
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#2563ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  submitButtonDisabled: {
    backgroundColor: '#ccc',
    shadowOpacity: 0,
    elevation: 0,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
