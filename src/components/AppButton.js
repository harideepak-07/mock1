import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import {
  colors,
  layout,
  radii,
  shadows,
  spacing,
  typography,
} from '../theme/theme';

/**
 * Reusable themed button for RescuePlay.
 *
 * @param {object} props
 * @param {string} props.label
 * @param {() => void} [props.onPress]
 * @param {'primary' | 'secondary' | 'outline' | 'danger'} [props.variant='primary']
 * @param {boolean} [props.disabled=false]
 * @param {boolean} [props.loading=false]
 * @param {string} [props.accessibilityLabel]
 * @param {object} [props.style]
 * @param {object} [props.textStyle]
 */
export default function AppButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  accessibilityLabel,
  style,
  textStyle,
}) {
  const isDisabled = disabled || loading;

  const containerVariantStyle =
    variant === 'secondary'
      ? styles.secondary
      : variant === 'outline'
      ? styles.outline
      : variant === 'danger'
      ? styles.danger
      : styles.primary;

  const textVariantStyle =
    variant === 'outline' ? styles.outlineText : styles.solidText;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      disabled={isDisabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={[
        styles.base,
        containerVariantStyle,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' ? colors.primary : colors.textInverse}
        />
      ) : (
        <Text style={[styles.textBase, textVariantStyle, textStyle]}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: layout.buttonHeight,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
  },
  primary: {
    backgroundColor: colors.primary,
    ...shadows.sm,
  },
  secondary: {
    backgroundColor: colors.secondary,
    ...shadows.sm,
  },
  outline: {
    backgroundColor: colors.surface,
    borderWidth: layout.borderWidthThick,
    borderColor: colors.primary,
  },
  danger: {
    backgroundColor: colors.danger,
    ...shadows.sm,
  },
  disabled: {
    opacity: 0.6,
  },
  textBase: {
    ...typography.button,
  },
  solidText: {
    color: colors.textInverse,
  },
  outlineText: {
    color: colors.primary,
  },
});
