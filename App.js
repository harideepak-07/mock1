import React from 'react';
import WelcomeScreen from './src/screens/WelcomeScreen';

/**
 * RescuePlay App Entry Point
 *
 * Renders WelcomeScreen for preview. Navigation callbacks will be
 * connected to the Auth stack in Stage 5.
 */
export default function App() {
  const handleLogin = () => {
    console.log('[App] Navigate to Login screen (Stage 5 placeholder)');
  };

  const handleRegister = () => {
    console.log('[App] Navigate to Register screen (Stage 5 placeholder)');
  };

  return (
    <WelcomeScreen
      onLogin={handleLogin}
      onRegister={handleRegister}
    />
  );
}
