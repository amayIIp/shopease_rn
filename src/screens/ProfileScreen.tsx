import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { supabase } from '../api/supabaseClient';

export default function ProfileScreen({ navigation }: any) {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleSignOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      logout();
    } catch (error: any) {
      Alert.alert('Sign Out Error', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      
      <View style={styles.infoBox}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user?.email}</Text>
      </View>
      
      <View style={styles.infoBox}>
        <Text style={styles.label}>User ID</Text>
        <Text style={styles.value}>{user?.id}</Text>
      </View>

      <TouchableOpacity style={styles.historyButton} onPress={() => navigation.navigate('OrderHistory')}>
        <Text style={styles.historyButtonText}>View Order History</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleSignOut}>
        <Text style={styles.buttonText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24 },
  title: { fontSize: 32, fontWeight: 'bold', marginTop: 48, marginBottom: 32 },
  infoBox: { marginBottom: 24, paddingBottom: 16, borderBottomWidth: 1, borderColor: '#eee' },
  label: { fontSize: 14, color: '#666', marginBottom: 4 },
  value: { fontSize: 18, fontWeight: '500' },
  button: { backgroundColor: 'red', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 16 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  historyButton: { backgroundColor: '#000', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 32 },
  historyButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
