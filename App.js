import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AuthStack from './src/navigation/AuthStack';
import AppStack from './src/navigation/AppStack';

/**
 * RescuePlay App Entry Point
 *
 * Mounts NavigationContainer once and switches between AuthStack
 * and AppStack based on session state.
 */
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {isAuthenticated ? (
          <AppStack onLogout={() => setIsAuthenticated(false)} />
        ) : (
          <AuthStack onAuthenticated={() => setIsAuthenticated(true)} />
        )}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
