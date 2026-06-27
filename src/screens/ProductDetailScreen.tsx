import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator, ScrollView, TouchableOpacity, Alert, FlatList } from 'react-native';
import { useProduct, useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import { useAIPresenceStore } from '../store/useAIPresenceStore';

const RecommendationCarousel = ({ currentProductId, navigation }: any) => {
  const { data: products } = useProducts();
  if (!products) return null;
  const recommendations = products.filter((p: any) => p.id !== currentProductId).slice(0, 4);

  return (
    <View style={styles.recommendationContainer}>
      <Text style={styles.sectionTitle}>✨ Might We Suggest</Text>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={recommendations}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }: any) => (
          <TouchableOpacity 
            style={styles.recCard}
            onPress={() => navigation.push('ProductDetail', { productId: item.id })}
          >
            <Image source={{ uri: item.image_url }} style={styles.recImage} />
            <Text style={styles.recName} numberOfLines={1}>{item.name}</Text>
            <Text style={styles.recPrice}>${item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default function ProductDetailScreen({ route, navigation }: any) {
  const { productId } = route.params;
  const { data: product, isLoading, error } = useProduct(productId);
  const { addMutation } = useCart();
  const [quantity, setQuantity] = useState(1);
  const setContext = useAIPresenceStore(state => state.setContext);

  useEffect(() => {
    if (product) {
      setContext('product_detail', product.id);
    }
  }, [product, setContext]);

  if (isLoading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  if (error || !product) return <View style={styles.center}><Text>Error loading product</Text></View>;

  const handleAddToCart = () => {
    addMutation.mutate({ productId: product.id, quantity }, {
      onSuccess: () => {
        Alert.alert('Success', 'Added to cart');
        navigation.navigate('MainTabs', { screen: 'Cart' });
      }
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image_url }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>${product.price}</Text>
        <Text style={styles.stock}>{product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}</Text>
        
        <Text style={styles.description}>{product.description}</Text>

        <TouchableOpacity style={styles.button} onPress={handleAddToCart} disabled={product.stock === 0 || addMutation.isPending}>
          {addMutation.isPending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Add to Cart</Text>
          )}
        </TouchableOpacity>
      </View>

      <RecommendationCarousel currentProductId={product.id} navigation={navigation} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', height: 300, resizeMode: 'cover' },
  content: { padding: 24 },
  category: { fontSize: 14, color: '#666', textTransform: 'uppercase', marginBottom: 8 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  price: { fontSize: 24, fontWeight: '600', marginBottom: 8 },
  stock: { fontSize: 14, color: 'green', marginBottom: 24 },
  description: { fontSize: 16, lineHeight: 24, color: '#444', marginBottom: 32 },
  button: { backgroundColor: '#000', padding: 16, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  recommendationContainer: { marginTop: 16, paddingBottom: 40 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 24, marginBottom: 16, color: '#1a365d' },
  recCard: { width: 140, marginLeft: 24, backgroundColor: '#f9f9f9', padding: 12, borderRadius: 12 },
  recImage: { width: '100%', height: 100, borderRadius: 8, marginBottom: 12 },
  recName: { fontSize: 14, fontWeight: '600', marginBottom: 4 },
  recPrice: { fontSize: 14, color: '#666' }
});
