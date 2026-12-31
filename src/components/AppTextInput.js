import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  colors,
  fontSizes,
  fontWeights,
  layout,
  radii,
  spacing,
  typography,
} from '../theme/theme';

/**
 * Reusable themed text input with optional label, error message,
 * and built-in show/hide password toggle.
 *
 * @param {object} props
 * @param {string} [props.label]
 * @param {string} props.value
 * @param {(text: string) => void} props.onChangeText
 * @param {string} [props.placeholder]
 * @param {boolean} [props.secureTextEntry=false]
 * @param {string} [props.error]
 * @param {string} [props.accessibilityLabel]
 * @param {object} [props.containerStyle]
 * @param {object} [props.inputStyle]
 */
export default function AppTextInput({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  error,
  accessibilityLabel,
  containerStyle,
  inputStyle,
  ...rest
}) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const shouldHideText = secureTextEntry && !isPasswordVisible;

  return (
    <View style={[styles.fieldGroup, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View
        style={[
          styles.inputContainer,
          error ? styles.inputContainerError : null,
        ]}
      >
        <TextInput
          style={[styles.input, inputStyle]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.mutedText}
          secureTextEntry={shouldHideText}
          accessibilityLabel={accessibilityLabel || label || placeholder}
          {...rest}
        />

        {secureTextEntry ? (
          <TouchableOpacity
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordVisible
                ? `Hide ${label ? label.toLowerCase() : 'password'}`
                : `Show ${label ? label.toLowerCase() : 'password'}`
            }
            style={styles.toggleButton}
            activeOpacity={0.7}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.toggleButtonText}>
              {isPasswordVisible ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fieldGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.label,
    color: colors.navy,
    marginBottom: spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.inputHeight,
    backgroundColor: colors.background,
    borderWidth: layout.borderWidth,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
  },
  inputContainerError: {
    borderColor: colors.danger,
  },
  input: {
    flex: 1,
    minHeight: layout.inputHeight,
    fontSize: fontSizes.md,
    color: colors.text,
    paddingRight: spacing.sm,
  },
  toggleButton: {
    minWidth: 52,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    borderRadius: radii.sm,
  },
  toggleButtonText: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    color: colors.primary,
  },
  errorText: {
    fontSize: fontSizes.xs,
    color: colors.danger,
    marginTop: spacing.xs,
  },
});
