// App.tsx
import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store, persistor } from './src/store';
import { AppNavigator } from './src/navigation/AppNavigator';
import { colors } from './src/utils/theme';

// Écran de chargement pendant la réhydratation du store persisté
const LoadingScreen = () => (
  <View style={styles.loading}>
    <ActivityIndicator size="large" color={colors.primary} />
  </View>
);

export default function App() {
  return (
    // 1. Provider Redux — rend le store accessible à toute l'app
    <Provider store={store}>
      {/* 2. PersistGate — attend que AsyncStorage soit chargé avant d'afficher l'app */}
      <PersistGate loading={<LoadingScreen />} persistor={persistor}>
        {/* 3. SafeAreaProvider — gestion des encoches iOS/Android */}
        <SafeAreaProvider>
          <AppNavigator />
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
