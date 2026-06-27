import React from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useUserRegistries } from '../hooks/useRegistry';

export default function RegistryScreen({ navigation }: any) {
  const { data: registries, isLoading } = useUserRegistries();

  if (isLoading) {
    return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  }

  const renderItem = ({ item }: any) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('RegistryDashboard', { registryId: item.id })}
    >
      <Text style={styles.cardTitle}>{item.event_type} Registry</Text>
      <Text style={styles.cardSub}>Date: {new Date(item.event_date).toLocaleDateString()}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registries</Text>
      
      <TouchableOpacity 
        style={styles.savedBtn}
        onPress={() => navigation.navigate('SavedItems')}
      >
        <Text style={styles.savedText}>View Saved Items</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.createBtn}
        onPress={() => navigation.navigate('CreateRegistry')}
      >
        <Text style={styles.createText}>+ Create New Registry</Text>
      </TouchableOpacity>

      {(!registries || registries.length === 0) ? (
        <Text style={styles.empty}>You don't have any registries yet.</Text>
      ) : (
        <FlatList
          data={registries}
          renderItem={renderItem}
          keyExtractor={(i) => i.id.toString()}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', margin: 16, marginTop: 48 },
  empty: { fontSize: 18, color: '#666', margin: 16 },
  list: { padding: 16 },
  card: { backgroundColor: '#f9f9f9', padding: 16, borderRadius: 8, marginBottom: 16 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  cardSub: { fontSize: 14, color: '#666' },
  savedBtn: { marginHorizontal: 16, marginBottom: 12, padding: 16, backgroundColor: '#eee', borderRadius: 8, alignItems: 'center' },
  savedText: { fontSize: 16, fontWeight: '600' },
  createBtn: { marginHorizontal: 16, marginBottom: 16, padding: 16, backgroundColor: '#000', borderRadius: 8, alignItems: 'center' },
  createText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
