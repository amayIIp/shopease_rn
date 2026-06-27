import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Switch, ActivityIndicator, Alert } from 'react-native';
import { useCreateRegistry } from '../../hooks/useRegistry';
import { useAuthStore } from '../../store/authStore';

export default function CreateRegistryScreen({ navigation }: any) {
  const user = useAuthStore((state: any) => state.user);
  const { mutateAsync: createRegistry, isPending } = useCreateRegistry();

  const [eventType, setEventType] = useState('Wedding');
  const [eventDate, setEventDate] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  const handleCreate = async () => {
    if (!user) return;
    try {
      const reg = await createRegistry({
        user_id: user.id,
        event_type: eventType,
        event_date: eventDate || new Date().toISOString(),
        event_location: eventLocation,
        is_public: isPublic
      });
      navigation.replace('RegistryDashboard', { registryId: reg.id });
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to create registry');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>New Registry</Text>

      <Text style={styles.label}>Event Type</Text>
      <TextInput 
        style={styles.input} 
        value={eventType} 
        onChangeText={setEventType} 
        placeholder="e.g. Wedding, Baby Shower" 
      />

      <Text style={styles.label}>Event Date (YYYY-MM-DD)</Text>
      <TextInput 
        style={styles.input} 
        value={eventDate} 
        onChangeText={setEventDate} 
        placeholder="2027-05-15" 
      />

      <Text style={styles.label}>Event Location</Text>
      <TextInput 
        style={styles.input} 
        value={eventLocation} 
        onChangeText={setEventLocation} 
        placeholder="San Francisco, CA" 
      />

      <View style={styles.switchRow}>
        <Text style={styles.label}>Make Public (Searchable)</Text>
        <Switch value={isPublic} onValueChange={setIsPublic} />
      </View>

      <TouchableOpacity 
        style={[styles.createBtn, isPending && styles.disabled]} 
        onPress={handleCreate}
        disabled={isPending}
      >
        {isPending ? <ActivityIndicator color="#fff" /> : <Text style={styles.createText}>Create Registry</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 24, marginTop: 12 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8, marginTop: 16 },
  input: { borderBottomWidth: 1, borderBottomColor: '#ccc', fontSize: 16, paddingVertical: 8 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 24, marginBottom: 32 },
  createBtn: { backgroundColor: '#000', padding: 16, borderRadius: 8, alignItems: 'center' },
  disabled: { opacity: 0.7 },
  createText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
