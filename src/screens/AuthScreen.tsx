import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { supabase } from '../api/supabaseClient';

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }
    
    setLoading(true);
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        if (!name) {
          Alert.alert('Error', 'Please enter your name');
          setLoading(false);
          return;
        }
        // Our backend /auth/signup handles upsert, but since we are using Supabase directly here for simplicity:
        // Wait, the prompt says "Auth flow exactly: Supabase auth method used... how session token is stored".
        // The original backend has `POST /auth/signup` and `POST /auth/login`. It might be better to call the backend 
        // to ensure the `users` table is upserted, OR use Supabase directly and rely on the backend triggering a webhook.
        // The prompt says "Auth: Supabase sign-up/sign-in screen, session persisted via AsyncStorage". 
        // Let's use Supabase client directly since it matches the typical Expo Supabase workflow, but wait, 
        // the backend `auth.js` explicitly says "// Upsert into public.users to ensure foreign key constraints (like cart_items) pass".
        // To be safe and mirror exactly, let's call our backend API for auth. Wait! Supabase auth stores the session via the client. 
        // If we call the backend `/auth/login`, it doesn't give us the Supabase session in the client to use with `supabase.auth.getSession()`.
        // Actually, calling `supabase.auth.signInWithPassword` from the client DOES trigger Supabase triggers if they exist. 
        // But the original app called `/auth/signup` to ensure upsert. 
        // Let's use `supabase.auth.signInWithPassword` and `supabase.auth.signUp` directly on the client. 
        // If the `users` table lacks a row, we can just insert it.
        const { error, data } = await supabase.auth.signUp({ 
          email, 
          password, 
          options: { data: { full_name: name } } 
        });
        if (error) throw error;
        
        // Ensure user row exists for backend foreign keys
        if (data.user) {
          await supabase.from('users').upsert({
            id: data.user.id,
            email: data.user.email,
            name: name
          });
        }
      }
    } catch (error: any) {
      Alert.alert('Auth Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isLogin ? 'Welcome Back' : 'Create Account'}</Text>
      
      {!isLogin && (
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
      )}
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      
      <TouchableOpacity style={styles.button} onPress={handleAuth} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>{isLogin ? 'Login' : 'Sign Up'}</Text>}
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
        <Text style={styles.switchText}>
          {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Login'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 32,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#000',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  switchText: {
    color: '#666',
    textAlign: 'center',
    fontSize: 14,
  },
});
