import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator, Image } from 'react-native';
import { useCart } from '../hooks/useCart';
import { useCartStore } from '../store/cartStore';
import { useCartCoach, useOccasionDetect } from '../hooks/useCartIntelligence';

export default function CartScreen({ navigation }: any) {
  const { cartQuery, removeMutation } = useCart();
  const getTotals = useCartStore((state) => state.getTotals);
  const items = useCartStore((state) => state.items);

  const { subtotal } = getTotals();

  const { data: coachData } = useCartCoach();
  const { data: occasionData } = useOccasionDetect();

  if (cartQuery.isLoading) {
    return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  }

  const renderItem = ({ item }: any) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.products?.image_url }} style={styles.image} />
      <View style={styles.itemDetails}>
        <Text style={styles.name}>{item.products?.name}</Text>
        <Text style={styles.price}>${item.products?.price} x {item.quantity}</Text>
      </View>
      <TouchableOpacity 
        style={styles.removeBtn}
        onPress={() => removeMutation.mutate(item.id)}
      >
        <Text style={styles.removeText}>X</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>
      {items.length === 0 ? (
        <Text style={styles.empty}>Cart is empty</Text>
      ) : (
        <>
          {(coachData || occasionData) && (
            <View style={styles.aiPanel}>
              <Text style={styles.aiTitle}>✨ Cart Coach Insights</Text>
              {coachData && <Text style={styles.aiText}>Score: {coachData.score}/10 - {coachData.insights}</Text>}
              {occasionData && <Text style={styles.aiText}>Likely Occasion: {occasionData.occasion}</Text>}
            </View>
          )}
          <FlatList
            data={items}
            renderItem={renderItem}
            keyExtractor={(i) => i.id.toString()}
            contentContainerStyle={styles.list}
          />
          <View style={styles.footer}>
            <Text style={styles.totalText}>Subtotal: ${subtotal.toFixed(2)}</Text>
            <TouchableOpacity 
              style={styles.checkoutBtn}
              onPress={() => navigation.navigate('Checkout')}
            >
              <Text style={styles.checkoutText}>Proceed to Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', margin: 16, marginTop: 48 },
  empty: { fontSize: 18, margin: 16, color: '#666' },
  aiPanel: { backgroundColor: '#f0f4ff', padding: 16, marginHorizontal: 16, marginBottom: 16, borderRadius: 8, borderWidth: 1, borderColor: '#d0dfff' },
  aiTitle: { fontSize: 16, fontWeight: 'bold', color: '#1a365d', marginBottom: 8 },
  aiText: { fontSize: 14, color: '#2a4365', marginBottom: 4 },
  list: { padding: 16, paddingTop: 0 },
  cartItem: { flexDirection: 'row', marginBottom: 16, alignItems: 'center', backgroundColor: '#f9f9f9', padding: 12, borderRadius: 8 },
  image: { width: 60, height: 60, borderRadius: 4, marginRight: 12 },
  itemDetails: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600' },
  price: { fontSize: 14, color: '#666', marginTop: 4 },
  removeBtn: { padding: 8 },
  removeText: { color: 'red', fontWeight: 'bold' },
  footer: { padding: 24, borderTopWidth: 1, borderColor: '#eee' },
  totalText: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  checkoutBtn: { backgroundColor: '#000', padding: 16, borderRadius: 8, alignItems: 'center' },
  checkoutText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
