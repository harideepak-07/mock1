import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AppButton from '../components/AppButton';
import AppTextInput from '../components/AppTextInput';
import { useAuth } from '../context/AuthContext';
import { isFormValid, validateLoginForm } from '../utils/validation';
import {
  colors,
  fontSizes,
  fontWeights,
  layout,
  radii,
  shadows,
  spacing,
  typography,
} from '../theme/theme';

/**
 * LoginScreen — Sign-in form for RescuePlay using local AuthContext.
 *
 * @param {object} props
 * @param {(user: object) => void} [props.onLogin]
 * @param {() => void} [props.onRegister]
 * @param {() => void} [props.onBack]
 */
export default function LoginScreen({ onLogin, onRegister, onBack }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const errors = useMemo(
    () => validateLoginForm({ email, password }),
    [email, password]
  );
  const canSubmit = isFormValid(errors);

  const handleFieldChange = (field, setter) => (value) => {
    setter(value);
    if (authError) {
      setAuthError('');
    }
    if (!touched[field]) {
      setTouched((prev) => ({ ...prev, [field]: true }));
    }
  };

  const handleFieldBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleLogin = async () => {
    setTouched({ email: true, password: true });
    if (!canSubmit || submitting) {
      return;
    }

    setSubmitting(true);
    setAuthError('');
    const result = await login({ email, password });
    setSubmitting(false);

    if (!result.ok) {
      setAuthError(result.error);
      return;
    }

    if (typeof onLogin === 'function') {
      onLogin(result.user);
    }
  };

  const handleRegisterLink = () => {
    if (typeof onRegister === 'function') {
      onRegister();
    } else {
      console.log('[LoginScreen] Register link pressed (navigation placeholder)');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            {typeof onBack === 'function' && (
              <TouchableOpacity
                onPress={onBack}
                accessibilityRole="button"
                accessibilityLabel="Go back"
                style={styles.backButton}
                activeOpacity={0.75}
              >
                <Text style={styles.backButtonText}>← Back</Text>
              </TouchableOpacity>
            )}

            <View style={styles.header}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>RescuePlay</Text>
              </View>
              <Text style={styles.title}>Welcome back</Text>
              <Text style={styles.subtitle}>
                Log in to continue your disaster-preparedness training.
              </Text>
            </View>

            <View style={styles.card}>
              {authError ? (
                <View style={styles.errorBanner} accessibilityRole="alert">
                  <Text style={styles.errorBannerText}>{authError}</Text>
                </View>
              ) : null}

              <AppTextInput
                label="Email"
                value={email}
                onChangeText={handleFieldChange('email', setEmail)}
                onBlur={handleFieldBlur('email')}
                error={touched.email ? errors.email : ''}
                placeholder="student@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="next"
                accessibilityLabel="Email address"
              />

              <AppTextInput
                label="Password"
                value={password}
                onChangeText={handleFieldChange('password', setPassword)}
                onBlur={handleFieldBlur('password')}
                error={touched.password ? errors.password : ''}
                placeholder="Enter your password"
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="password"
                textContentType="password"
                returnKeyType="done"
                onSubmitEditing={handleLogin}
                accessibilityLabel="Password"
              />

              <AppButton
                label="Login"
                onPress={handleLogin}
                disabled={!canSubmit}
                loading={submitting}
                accessibilityLabel="Log in to RescuePlay"
                style={styles.submitButton}
              />

              <Text style={styles.devNote}>
                Local demo auth stored on this device via AsyncStorage.
              </Text>
            </View>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>New here? </Text>
              <TouchableOpacity
                onPress={handleRegisterLink}
                accessibilityRole="link"
                accessibilityLabel="Register for a new RescuePlay account"
                activeOpacity={0.7}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Text style={styles.registerLink}>Register</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: layout.screenPaddingHorizontal,
    paddingVertical: layout.screenPaddingVertical,
  },
  container: {
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.md,
    borderRadius: radii.sm,
  },
  backButtonText: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    color: colors.primary,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  badge: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.pill,
    borderWidth: layout.borderWidth,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  badgeText: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: colors.navy,
    letterSpacing: 0.4,
  },
  title: {
    ...typography.h2,
    color: colors.navy,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.bodyMuted,
    textAlign: 'center',
    maxWidth: 320,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.xl,
    padding: layout.cardPadding,
    borderWidth: layout.borderWidth,
    borderColor: colors.borderLight,
    ...shadows.md,
  },
  errorBanner: {
    backgroundColor: colors.dangerSoft,
    borderWidth: layout.borderWidth,
    borderColor: colors.dangerLight,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.lg,
  },
  errorBannerText: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    color: colors.danger,
  },
  submitButton: {
    marginTop: spacing.xs,
  },
  devNote: {
    ...typography.caption,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  footerText: {
    ...typography.bodyMuted,
  },
  registerLink: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    color: colors.primary,
  },
});
