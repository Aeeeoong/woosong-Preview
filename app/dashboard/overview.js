import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function DashboardOverviewScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>학사 지표 요약</Text>
      <Text style={styles.body}>
        대시보드 요약 화면입니다. 주요 학사 지표와 알림을 한눈에 확인할 수 있도록
        구성할 수 있습니다.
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

