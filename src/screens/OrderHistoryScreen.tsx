import React from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Image } from 'react-native';
import { useOrders } from '../hooks/useOrders';

export default function OrderHistoryScreen() {
  const { data: orders, isLoading } = useOrders();

  if (isLoading) {
    return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  }

  const renderOrderItem = (item: any) => (
    <View key={item.id} style={styles.productRow}>
      <Image source={{ uri: item.product?.image_url }} style={styles.image} />
      <View style={styles.productDetails}>
        <Text style={styles.productName}>{item.product?.name}</Text>
        <Text style={styles.productMeta}>Qty: {item.quantity}  •  ${item.price_snapshot}</Text>
      </View>
    </View>
  );

  const renderOrder = ({ item: order }: any) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order #{order.id.split('-')[0]}</Text>
        <Text style={styles.orderStatus}>{order.status}</Text>
      </View>
      <Text style={styles.orderDate}>{new Date(order.created_at).toLocaleDateString()}</Text>
      
      <View style={styles.itemsContainer}>
        {order.items?.map(renderOrderItem)}
      </View>

      <View style={styles.orderFooter}>
        <Text style={styles.orderTotalLabel}>Total:</Text>
        <Text style={styles.orderTotal}>${order.total_amount}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {(!orders || orders.length === 0) ? (
        <Text style={styles.empty}>You don't have any past orders.</Text>
      ) : (
        <FlatList
          data={orders}
          renderItem={renderOrder}
          keyExtractor={(o) => o.id}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  empty: { fontSize: 16, color: '#666', margin: 24, textAlign: 'center' },
  list: { padding: 16 },
  orderCard: { backgroundColor: '#f9f9f9', borderRadius: 12, padding: 16, marginBottom: 16 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  orderId: { fontSize: 16, fontWeight: 'bold' },
  orderStatus: { fontSize: 14, fontWeight: '600', color: '#2b6cb0', backgroundColor: '#ebf8ff', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, overflow: 'hidden' },
  orderDate: { fontSize: 14, color: '#666', marginBottom: 16 },
  itemsContainer: { borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 12 },
  productRow: { flexDirection: 'row', marginBottom: 12, alignItems: 'center' },
  image: { width: 50, height: 50, borderRadius: 8, marginRight: 12 },
  productDetails: { flex: 1 },
  productName: { fontSize: 14, fontWeight: '500' },
  productMeta: { fontSize: 12, color: '#666', marginTop: 4 },
  orderFooter: { borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderTotalLabel: { fontSize: 16, fontWeight: '600' },
  orderTotal: { fontSize: 18, fontWeight: 'bold' }
});
