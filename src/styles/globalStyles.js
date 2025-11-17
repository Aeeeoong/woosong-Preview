import { StyleSheet } from 'react-native';

export const palette = {
  background: '#f9fafb',
  surface: '#ffffff',
  primary: '#2563eb',
  primaryDark: '#1e40af',
  border: '#e5e7eb',
  textPrimary: '#111827',
  textSecondary: '#4b5563',
  textTertiary: '#6b7280',
  onPrimary: '#ffffff',
};

export const globalStyles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: palette.background,
  },
});
