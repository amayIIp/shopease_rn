import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

export default function OnboardingScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome to Shopease ✦</Text>
        <Text style={styles.subtitle}>Your personal AI-powered shopping companion.</Text>
        
        <View style={styles.feature}>
          <Text style={styles.featureTitle}>✨ AI Assistant</Text>
          <Text style={styles.featureDesc}>Get contextual help, style advice, and instant answers anywhere in the app.</Text>
        </View>

        <View style={styles.feature}>
          <Text style={styles.featureTitle}>📷 Visual Search</Text>
          <Text style={styles.featureDesc}>Find products by snapping a photo. Match exact objects or just capture the vibe.</Text>
        </View>

        <View style={styles.feature}>
          <Text style={styles.featureTitle}>🎁 Smart Registries</Text>
          <Text style={styles.featureDesc}>Create shared wishlists and let our AI suggest the perfect items based on your event.</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.replace('Auth')}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, justifyContent: 'center' },
  content: { flex: 1, justifyContent: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 12, color: '#000' },
  subtitle: { fontSize: 18, color: '#666', marginBottom: 48, lineHeight: 26 },
  feature: { marginBottom: 32 },
  featureTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, color: '#1a365d' },
  featureDesc: { fontSize: 16, color: '#444', lineHeight: 24 },
  button: { backgroundColor: '#000', padding: 16, borderRadius: 8, alignItems: 'center', marginBottom: 32 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
