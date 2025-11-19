import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { palette } from '../styles/globalStyles';
import Notification from './Notification';
import Menu from './Menu';

export default function Header() {
  return (
    <View style={styles.headerContainer}>
      <Text style={styles.headerTitle} numberOfLines={1}>
        LOGO
      </Text>
      <View style={styles.buttonContainer}>
        <Notification />
        <Menu />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: palette.surface,
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  buttonContainer: {
    flexDirection: 'row',
  },
});
