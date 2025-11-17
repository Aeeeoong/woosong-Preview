import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { palette } from '../styles/globalStyles';

export default function LoginScreen() {
  const { login } = useAuth();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>로그인 화면</Text>
      <Pressable
        style={styles.button}
        onPress={() => {
          login();
        }}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonLabel}>로그인</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: palette.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.onPrimary,
  },
});
