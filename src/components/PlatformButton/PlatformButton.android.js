import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const AndroidButton = ({title, onPress, variant = 'primary', disabled = false}) => {
  return (
    <TouchableOpacity
      style={[styles.button, styles[variant], disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}>
      <Text style={[styles.text, styles[`${variant}Text`]]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  primary: {
    backgroundColor: '#2196F3',
  },
  secondary: {
    backgroundColor: '#FF5722',
  },
  disabled: {
    backgroundColor: '#cccccc',
    elevation: 0,
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'Roboto',
  },
  primaryText: {
    color: '#ffffff',
  },
  secondaryText: {
    color: '#ffffff',
  },
});

export default AndroidButton;
