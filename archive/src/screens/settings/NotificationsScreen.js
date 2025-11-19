import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SettingsNotificationsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>알림 설정</Text>
      <Text style={styles.body}>
        알림 설정 화면입니다. 푸시 알림, 이메일 공지, SMS 발송 여부 등을 제어할 수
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

