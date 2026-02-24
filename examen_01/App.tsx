import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from 'react-redux';

import store from './src/redux/store';
import NativeLocalStorage from './localStorage/NativeLocalStorage';
import LoginScreen from './src/views/LoginScreen';
import ProductsScreen from './src/views/ProductsScreen';
import DetailScreen from './src/views/DetailScreen';
import CartScreen from './src/views/CartScreen';

const Stack = createNativeStackNavigator();

// Navegación principal, solo disponible si el usuario está autenticado
const AppNavigator = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Verificamos si existe sesión guardada en SharedPreferences
    const token = NativeLocalStorage?.getItem('token');
    if (token && token.length > 0) setIsLoggedIn(true);
  }, []);

  const handleLogout = () => {
    // Limpiamos SharedPreferences al cerrar sesión
    NativeLocalStorage?.clear();
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <View style={{ flex: 1 }}>
        <LoginScreen onLogin={() => setIsLoggedIn(true)} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Products"
          options={{ title: 'Fake Store' }}>
          {props => <ProductsScreen {...props} onLogout={handleLogout} />}
        </Stack.Screen>
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ title: 'Detalle del Producto' }} />
        <Stack.Screen
          name="Cart"
          component={CartScreen}
          options={{ title: 'Carrito de Compras' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

// Provider envuelve toda la app para que Redux esté disponible globalmente
const App = () => (
  <Provider store={store}>
    <AppNavigator />
  </Provider>
);

export default App;