import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ScheduleCalendarScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>학사 일정 표</Text>
      <Text style={styles.body}>
        학사 일정 화면입니다. 학기별 주요 일정과 행사 일정을 한눈에 확인할 수 있도록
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

