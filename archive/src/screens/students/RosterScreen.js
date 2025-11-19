import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function StudentRosterScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>학생 목록</Text>
      <Text style={styles.body}>
        학생 목록 화면입니다. 인원 검색, 필터, 상세 정보 연결을 위한 기반 화면으로
        사용할 수 있습니다.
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

