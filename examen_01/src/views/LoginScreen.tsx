import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import axios from 'axios';
import NativeLocalStorage from '../../localStorage/NativeLocalStorage';
import style_01 from '../styles/style_01';

interface Props {
  onLogin: () => void;
}

// Pantalla de login, autentica contra la API de Fake Store
const LoginScreen = ({ onLogin }: Props) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!username || !password) { setError('Completa todos los campos'); return; }
    setLoading(true);
    setError('');
    try {
      // Consumo del endpoint de login de la API
      const response = await axios.post('https://fakestoreapi.com/auth/login', {
        username,
        password,
      });
      const token = response.data.token;
      // Guardamos usuario, contraseña y token en SharedPreferences
      NativeLocalStorage?.setItem(username, 'username');
      NativeLocalStorage?.setItem(password, 'password');
      NativeLocalStorage?.setItem(token, 'token');
      onLogin();
    } catch (e) {
      setError('Usuario o contraseña inválidos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={style_01.loginContainer}>
      <View style={style_01.loginCard}>
        <Text style={style_01.title}>🛍️ Fake Store</Text>
        <Text style={style_01.loginSubtitle}>Inicia sesión para continuar</Text>
        <Text style={style_01.inputLabel}>Usuario</Text>
        <TextInput
          style={style_01.input}
          placeholder="Ingresa tu usuario"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />
        <Text style={style_01.inputLabel}>Contraseña</Text>
        <TextInput
          style={style_01.input}
          placeholder="Ingresa tu contraseña"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {error ? <Text style={style_01.errorText}>{error}</Text> : null}
        <TouchableOpacity style={style_01.button} onPress={handleLogin} disabled={loading}>
          <Text style={style_01.buttonText}>{loading ? 'Ingresando...' : 'Ingresar'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default LoginScreen;