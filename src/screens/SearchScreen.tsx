import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import * as ImagePicker from 'expo-image-picker';
import { useProductSearch } from '../hooks/useProductSearch';
import { useVisualSearch } from '../hooks/useVisualSearch';
import { Product } from '../types/product';
import Constants from 'expo-constants';

const DEVICE_ID = Constants.installationId || 'default-device-id';

export default function SearchScreen({ navigation }: any) {
  const [query, setQuery] = useState('');
  const [visualMode, setVisualMode] = useState<'object' | 'aesthetic'>('object');
  const textSearch = useProductSearch();
  const visualSearch = useVisualSearch();

  const handleTextSearch = () => {
    if (!query) return;
    textSearch.mutate({ query, deviceId: DEVICE_ID });
  };

  const handleVisualSearch = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      base64: true,
      quality: 0.5,
    });

    if (!result.canceled && result.assets[0].base64) {
      visualSearch.mutate({ 
        base64Image: result.assets[0].base64, 
        deviceId: DEVICE_ID,
        mode: visualMode,
        dominantColors: visualMode === 'aesthetic' ? ['beige', 'cream'] : [] // Emulate local color extraction
      });
    }
  };

  const isLoading = textSearch.isPending || visualSearch.isPending;
  const products = (textSearch.data || visualSearch.data?.products || visualSearch.data || []) as Product[];

  const renderItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
    >
      <Image source={{ uri: item.image_url }} style={styles.image} />
      <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.price}>${item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Search</Text>
      
      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Search products..."
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleTextSearch}
        />
        <View style={styles.visualToggle}>
          <TouchableOpacity 
            style={[styles.toggleBtn, visualMode === 'object' && styles.activeToggle]}
            onPress={() => setVisualMode('object')}
          >
            <Text style={styles.toggleText}>Obj</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.toggleBtn, visualMode === 'aesthetic' && styles.activeToggle]}
            onPress={() => setVisualMode('aesthetic')}
          >
            <Text style={styles.toggleText}>Vibe</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.cameraButton} onPress={handleVisualSearch}>
          <Text style={styles.cameraText}>📷</Text>
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" style={{ marginTop: 32 }} />
      ) : (
        <FlashList
          data={products}
          renderItem={renderItem}
          // @ts-ignore
          estimatedItemSize={200}
          numColumns={2}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 32, fontWeight: 'bold', margin: 16, marginTop: 48 },
  searchRow: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 16, alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8, fontSize: 16 },
  visualToggle: { flexDirection: 'row', marginLeft: 8, backgroundColor: '#eee', borderRadius: 8, overflow: 'hidden' },
  toggleBtn: { paddingHorizontal: 12, paddingVertical: 14 },
  activeToggle: { backgroundColor: '#ddd' },
  toggleText: { fontSize: 12, fontWeight: 'bold' },
  cameraButton: { marginLeft: 8, backgroundColor: '#f0f0f0', padding: 12, borderRadius: 8, justifyContent: 'center' },
  cameraText: { fontSize: 20 },
  listContent: { padding: 16 },
  card: { flex: 1, margin: 8, borderRadius: 8, backgroundColor: '#f9f9f9', overflow: 'hidden' },
  image: { width: '100%', height: 150, resizeMode: 'cover' },
  name: { fontSize: 14, fontWeight: '600', margin: 8 },
  price: { fontSize: 14, color: '#666', marginHorizontal: 8, marginBottom: 8 },
});
