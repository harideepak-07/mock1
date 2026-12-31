import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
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
 * Simple themed button used until shared Button components are extracted.
 */
function ThemedButton({ label, onPress, variant = 'primary', accessibilityLabel }) {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      style={[
        styles.buttonBase,
        isPrimary ? styles.buttonPrimary : styles.buttonSecondary,
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          isPrimary ? styles.buttonTextPrimary : styles.buttonTextSecondary,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

/**
 * Simple disaster-preparedness emblem illustration built with pure themed Views
 * so no extra icon/SVG dependencies are required.
 */
function PreparednessIllustration() {
  return (
    <View style={styles.illustrationWrapper} accessible accessibilityLabel="RescuePlay safety shield emblem">
      {/* Decorative accent rings & dots */}
      <View style={styles.outerRing} />
      <View style={[styles.accentDot, styles.accentDotOrange]} />
      <View style={[styles.accentDot, styles.accentDotGreen]} />
      <View style={[styles.accentDot, styles.accentDotBlue]} />

      {/* Center shield badge */}
      <View style={styles.shieldOuter}>
        <View style={styles.shieldInner}>
          {/* Safety cross */}
          <View style={styles.crossVertical} />
          <View style={styles.crossHorizontal} />
        </View>
      </View>

      {/* Mini readiness badge */}
      <View style={styles.readyBadge}>
        <Text style={styles.readyBadgeText}>READY</Text>
      </View>
    </View>
  );
}

/**
 * WelcomeScreen — First screen of RescuePlay.
 *
 * @param {object} props
 * @param {() => void} [props.onLogin] - Callback wired to Login navigation in Stage 5.
 * @param {() => void} [props.onRegister] - Callback wired to Register navigation in Stage 5.
 */
export default function WelcomeScreen({ onLogin, onRegister }) {
  const handleLogin = () => {
    if (typeof onLogin === 'function') {
      onLogin();
    } else {
      console.log('[WelcomeScreen] Login pressed (navigation placeholder)');
    }
  };

  const handleRegister = () => {
    if (typeof onRegister === 'function') {
      onRegister();
    } else {
      console.log('[WelcomeScreen] Register pressed (navigation placeholder)');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Brand pill */}
          <View style={styles.brandPill}>
            <View style={styles.brandPillDot} />
            <Text style={styles.brandPillText}>Disaster Preparedness</Text>
          </View>

          {/* Illustration */}
          <PreparednessIllustration />

          {/* Title & Tagline */}
          <View style={styles.header}>
            <Text style={styles.title}>RescuePlay</Text>
            <Text style={styles.tagline}>
              Learn today. Respond safely tomorrow.
            </Text>
          </View>

          {/* Quick highlight chips */}
          <View style={styles.highlightsRow}>
            <View style={[styles.chip, styles.chipBlue]}>
              <Text style={styles.chipTextBlue}>Quizzes</Text>
            </View>
            <View style={[styles.chip, styles.chipGreen]}>
              <Text style={styles.chipTextGreen}>Drills</Text>
            </View>
            <View style={[styles.chip, styles.chipOrange]}>
              <Text style={styles.chipTextOrange}>Badges</Text>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actionsCard}>
            <ThemedButton
              label="Login"
              variant="primary"
              onPress={handleLogin}
              accessibilityLabel="Login to RescuePlay"
            />
            <ThemedButton
              label="Register"
              variant="secondary"
              onPress={handleRegister}
              accessibilityLabel="Register a new RescuePlay account"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: layout.screenPaddingHorizontal,
    paddingVertical: layout.screenPaddingVertical,
  },
  container: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    alignItems: 'center',
  },

  // Top pill
  brandPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.pill,
    borderWidth: layout.borderWidth,
    borderColor: colors.border,
    marginBottom: spacing.xl,
  },
  brandPillDot: {
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: radii.full,
    backgroundColor: colors.success,
    marginRight: spacing.sm,
  },
  brandPillText: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
    color: colors.navy,
    letterSpacing: 0.4,
  },

  // Illustration
  illustrationWrapper: {
    width: 196,
    height: 196,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xxl,
    position: 'relative',
  },
  outerRing: {
    position: 'absolute',
    width: 184,
    height: 184,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceAlt,
    borderWidth: layout.borderWidthThick,
    borderColor: colors.border,
  },
  accentDot: {
    position: 'absolute',
    borderRadius: radii.full,
  },
  accentDotOrange: {
    width: 18,
    height: 18,
    backgroundColor: colors.warning,
    top: 14,
    right: 22,
  },
  accentDotGreen: {
    width: 14,
    height: 14,
    backgroundColor: colors.success,
    bottom: 24,
    left: 16,
  },
  accentDotBlue: {
    width: 12,
    height: 12,
    backgroundColor: colors.primaryLight,
    top: 38,
    left: 18,
  },
  shieldOuter: {
    width: 120,
    height: 132,
    backgroundColor: colors.navy,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.sm,
    ...shadows.lg,
  },
  shieldInner: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.primary,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    borderBottomLeftRadius: 52,
    borderBottomRightRadius: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crossVertical: {
    position: 'absolute',
    width: 22,
    height: 58,
    borderRadius: radii.sm,
    backgroundColor: colors.white,
  },
  crossHorizontal: {
    position: 'absolute',
    width: 58,
    height: 22,
    borderRadius: radii.sm,
    backgroundColor: colors.white,
  },
  readyBadge: {
    position: 'absolute',
    bottom: 8,
    backgroundColor: colors.warning,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    borderWidth: layout.borderWidthThick,
    borderColor: colors.surface,
    ...shadows.sm,
  },
  readyBadgeText: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.extrabold,
    color: colors.white,
    letterSpacing: 1,
  },

  // Header
  header: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.sm,
  },
  title: {
    ...typography.h1,
    color: colors.navy,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  tagline: {
    ...typography.body,
    color: colors.mutedText,
    textAlign: 'center',
    maxWidth: 320,
  },

  // Highlights
  highlightsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xxl,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.pill,
  },
  chipBlue: {
    backgroundColor: colors.primarySoft,
  },
  chipGreen: {
    backgroundColor: colors.successSoft,
  },
  chipOrange: {
    backgroundColor: colors.warningSoft,
  },
  chipTextBlue: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: colors.primaryDark,
  },
  chipTextGreen: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: colors.success,
  },
  chipTextOrange: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: colors.warning,
  },

  // Actions card
  actionsCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: colors.card,
    borderRadius: radii.xl,
    padding: layout.cardPadding,
    borderWidth: layout.borderWidth,
    borderColor: colors.borderLight,
    gap: spacing.md,
    ...shadows.md,
  },
  buttonBase: {
    height: layout.buttonHeight,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
    ...shadows.sm,
  },
  buttonSecondary: {
    backgroundColor: colors.surface,
    borderWidth: layout.borderWidthThick,
    borderColor: colors.primary,
  },
  buttonText: {
    ...typography.button,
  },
  buttonTextPrimary: {
    color: colors.textInverse,
  },
  buttonTextSecondary: {
    color: colors.primary,
  },
});
