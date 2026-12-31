import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import { colors } from '../theme/theme';

const Stack = createNativeStackNavigator();

/**
 * AuthStack — Unauthenticated navigation stack containing
 * Welcome, Login, and Register screens.
 */
export default function AuthStack({ onAuthenticated }) {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Welcome" options={{ title: 'Welcome' }}>
        {({ navigation }) => (
          <WelcomeScreen
            onLogin={() => navigation.navigate('Login')}
            onRegister={() => navigation.navigate('Register')}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Login" options={{ title: 'Login' }}>
        {({ navigation }) => (
          <LoginScreen
            onRegister={() => navigation.navigate('Register')}
            onBack={() => navigation.goBack()}
            onLogin={(credentials) => {
              if (typeof onAuthenticated === 'function') {
                onAuthenticated(credentials);
              }
            }}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Register" options={{ title: 'Register' }}>
        {({ navigation }) => (
          <RegisterScreen
            onLogin={() => navigation.navigate('Login')}
            onBack={() => navigation.goBack()}
            onRegister={(details) => {
              if (typeof onAuthenticated === 'function') {
                onAuthenticated(details);
              }
            }}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
