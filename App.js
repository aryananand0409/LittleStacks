import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { BookProvider } from './src/context/BookContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <BookProvider>
        <AppNavigator />
      </BookProvider>
    </SafeAreaProvider>
  );
}
