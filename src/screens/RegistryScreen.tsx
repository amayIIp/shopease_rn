import React from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Image, TouchableOpacity } from 'react-native';
import { useSavedItems } from '../hooks/useRegistry';

export default function RegistryScreen({ navigation }: any) {
  const { savedQuery, removeMutation } = useSavedItems();

  if (savedQuery.isLoading) {
    return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  }

  const items = savedQuery.data || [];

  const renderItem = ({ item }: any) => (
    <View style={styles.itemCard}>
      <Image source={{ uri: item.product?.image_url }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.name}>{item.product?.name}</Text>
        <Text style={styles.price}>${item.product?.price}</Text>
      </View>
      <TouchableOpacity 
        style={styles.removeBtn}
        onPress={() => removeMutation.mutate(item.product?.id)}
      >
        <Text style={styles.removeText}>X</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Saved for Later</Text>
      {items.length === 0 ? (
        <Text style={styles.empty}>No saved items yet.</Text>
      ) : (
        <FlatList
          data={items}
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
  itemCard: { flexDirection: 'row', backgroundColor: '#f9f9f9', padding: 12, borderRadius: 8, marginBottom: 16, alignItems: 'center' },
  image: { width: 60, height: 60, borderRadius: 4, marginRight: 12 },
  details: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600' },
  price: { fontSize: 14, color: '#666', marginTop: 4 },
  removeBtn: { padding: 8 },
  removeText: { color: 'red', fontWeight: 'bold' }
});
