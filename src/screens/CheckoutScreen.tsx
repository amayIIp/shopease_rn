import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import RazorpayCheckout from 'react-native-razorpay';
import { useCartStore } from '../store/cartStore';
import { useCheckout, useCompleteOrder } from '../hooks/useCheckout';
import { ENV } from '../config/env';
import { useAuthStore } from '../store/authStore';

export default function CheckoutScreen({ navigation }: any) {
  const getTotals = useCartStore((state) => state.getTotals);
  const items = useCartStore((state) => state.items);
  const user = useAuthStore((state) => state.user);
  
  const checkoutMutation = useCheckout();
  const completeOrderMutation = useCompleteOrder();
  
  const { subtotal } = getTotals();

  const handlePayment = async () => {
    try {
      // 1. Create order on backend
      const { rzpOrder } = await checkoutMutation.mutateAsync({ amount: subtotal, cartItems: items });
      
      // 2. Open Razorpay Checkout
      const options = {
        description: 'ShopEase Purchase',
        image: 'https://i.imgur.com/3g7nmJC.png',
        currency: 'INR',
        key: ENV.RAZORPAY_KEY_ID,
        amount: Math.round(subtotal * 100) as unknown as number,
        name: 'ShopEase',
        order_id: rzpOrder.id,
        prefill: {
          email: user?.email || '',
          contact: '',
          name: user?.name || ''
        },
        theme: { color: '#000000' }
      };

      RazorpayCheckout.open(options)
        .then(async (data: any) => {
          // Success
          await completeOrderMutation.mutateAsync({
            total: subtotal,
            cartItems: items,
            paymentId: data.razorpay_payment_id
          });
          
          navigation.replace('OrderConfirmation');
        })
        .catch((error: any) => {
          // Error or cancelled
          Alert.alert('Payment Error', `Error: ${error.code} | ${error.description}`);
        });

    } catch (error: any) {
      Alert.alert('Checkout Error', error.message);
    }
  };

  const isPending = checkoutMutation.isPending || completeOrderMutation.isPending;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout</Text>
      
      <View style={styles.summaryBox}>
        <Text style={styles.summaryTitle}>Order Summary</Text>
        <Text style={styles.summaryText}>Items: {items.length}</Text>
        <Text style={styles.summaryText}>Total to Pay: ${subtotal.toFixed(2)}</Text>
      </View>

      <TouchableOpacity 
        style={styles.payBtn} 
        onPress={handlePayment}
        disabled={isPending}
      >
        {isPending ? <ActivityIndicator color="#fff" /> : <Text style={styles.payText}>Pay with Razorpay</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24 },
  title: { fontSize: 32, fontWeight: 'bold', marginTop: 48, marginBottom: 32 },
  summaryBox: { padding: 24, backgroundColor: '#f9f9f9', borderRadius: 8, marginBottom: 32 },
  summaryTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  summaryText: { fontSize: 16, marginBottom: 8, color: '#444' },
  payBtn: { backgroundColor: '#000', padding: 16, borderRadius: 8, alignItems: 'center' },
  payText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
