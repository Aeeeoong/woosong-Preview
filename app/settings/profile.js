import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SettingsProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>계정 설정</Text>
      <Text style={styles.body}>
        계정 설정 화면입니다. 사용자 정보 변경, 비밀번호 업데이트 등의 기능을 구성할
        수 있습니다.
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

