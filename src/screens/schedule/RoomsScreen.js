import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ScheduleRoomsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>강의실 배정</Text>
      <Text style={styles.body}>
        강의실 배정 화면입니다. 수업별 강의실, 설비 정보, 예약 현황 등을 확인할 수
        있습니다.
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

