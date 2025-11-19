import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function DashboardAlertsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>알림 센터</Text>
      <Text style={styles.body}>
        대시보드 알림 센터입니다. 중요한 공지, 업데이트, 경고 메시지를 모아 볼 수
        있도록 구성할 수 있습니다.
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

