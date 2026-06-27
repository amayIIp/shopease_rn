import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useContributeToRegistry } from '../../hooks/useRegistry';

export default function ContributeScreen({ route, navigation }: any) {
  const { registryId, item } = route.params;
  const { mutateAsync: contribute, isPending } = useContributeToRegistry(registryId);

  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleContribute = async () => {
    if (!amount || !name) {
      Alert.alert('Required', 'Please enter your name and contribution amount.');
      return;
    }

    try {
      await contribute({
        registry_item_id: item.id,
        contributor_name: name,
        amount: parseFloat(amount),
        message
      });
      Alert.alert('Success', 'Thank you for your contribution!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to process contribution');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gift Contribution</Text>
      <Text style={styles.subtitle}>Towards {item.product?.name}</Text>

      <Text style={styles.label}>Your Name</Text>
      <TextInput 
        style={styles.input} 
        value={name} 
        onChangeText={setName} 
        placeholder="Jane Doe" 
      />

      <Text style={styles.label}>Amount ($)</Text>
      <TextInput 
        style={styles.input} 
        value={amount} 
        onChangeText={setAmount} 
        placeholder="50" 
        keyboardType="numeric"
      />

      <Text style={styles.label}>Message (Optional)</Text>
      <TextInput 
        style={[styles.input, { height: 80 }]} 
        value={message} 
        onChangeText={setMessage} 
        placeholder="Wishing you the best!"
        multiline
      />

      <TouchableOpacity 
        style={[styles.btn, isPending && styles.disabled]} 
        onPress={handleContribute}
        disabled={isPending}
      >
        {isPending ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Contribute</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginTop: 12 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 32, marginTop: 4 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8, marginTop: 16 },
  input: { borderBottomWidth: 1, borderBottomColor: '#ccc', fontSize: 16, paddingVertical: 8 },
  btn: { backgroundColor: '#000', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 48 },
  disabled: { opacity: 0.7 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
