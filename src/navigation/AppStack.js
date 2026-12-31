import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppButton from '../components/AppButton';
import { colors, layout, radii, shadows, spacing, typography } from '../theme/theme';

const Stack = createNativeStackNavigator();

/**
 * Temporary Home placeholder until the full Home/Board screen is built.
 */
function HomePlaceholderScreen({ onLogout }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>RescuePlay Board</Text>
          <Text style={styles.subtitle}>
            Welcome! This is the temporary authenticated Home placeholder.
          </Text>
          {typeof onLogout === 'function' ? (
            <AppButton
              label="Log out"
              variant="outline"
              onPress={onLogout}
              style={styles.logoutButton}
            />
          ) : null}
        </View>
      </View>
    </SafeAreaView>
  );
}

/**
 * AppStack — Navigation stack for authenticated screens.
 */
export default function AppStack({ onLogout }) {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: colors.navy },
        headerTintColor: colors.textInverse,
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Home" options={{ title: 'RescuePlay' }}>
        {() => <HomePlaceholderScreen onLogout={onLogout} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: layout.screenPaddingHorizontal,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.xl,
    padding: layout.cardPadding,
    borderWidth: layout.borderWidth,
    borderColor: colors.borderLight,
    alignItems: 'center',
    ...shadows.md,
  },
  title: {
    ...typography.h2,
    color: colors.navy,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.bodyMuted,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  logoutButton: {
    width: '100%',
  },
});
