import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function StudentSupportScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>학생 지원 요청</Text>
      <Text style={styles.body}>
        학생 지원 요청 화면입니다. 상담 신청, 학습 지원, 장학 정보 요청 등을 접수받는
        페이지로 사용할 수 있습니다.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    color: '#111827',
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#374151',
  },
});

