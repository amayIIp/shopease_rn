import React from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Image, TouchableOpacity, Share } from 'react-native';
import { useRegistryDashboard } from '../../hooks/useRegistry';

export default function RegistryDashboardScreen({ route, navigation }: any) {
  const { registryId } = route.params;
  const { data: dashboard, isLoading } = useRegistryDashboard(registryId);

  if (isLoading) {
    return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  }

  if (!dashboard) {
    return <View style={styles.center}><Text>Failed to load registry.</Text></View>;
  }

  const { registry, stats, items } = dashboard;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out our ${registry.event_type} Registry!`,
        url: `https://shopease.app/registry/${registry.share_token}`
      });
    } catch (error) {}
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.itemCard}>
      <Image source={{ uri: item.product?.image_url }} style={styles.image} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.product?.name}</Text>
        <Text style={styles.itemPrice}>${item.product?.price}</Text>
        <Text style={styles.itemStatus}>
          {item.quantity_received} / {item.quantity_requested} Received
        </Text>
      </View>
      {!item.is_fully_funded && (
        <TouchableOpacity 
          style={styles.contributeBtn}
          onPress={() => navigation.navigate('Contribute', { registryId, item })}
        >
          <Text style={styles.contributeText}>Gift</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <FlatList
      data={items}
      keyExtractor={(i) => i.id}
      contentContainerStyle={styles.container}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.title}>{registry.event_type} Registry</Text>
          <Text style={styles.subtitle}>{registry.event_location} • {new Date(registry.event_date).toLocaleDateString()}</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{stats.completion_pct}%</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{stats.days_until_event}</Text>
              <Text style={styles.statLabel}>Days Left</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>${stats.budget_remaining}</Text>
              <Text style={styles.statLabel}>Budget Left</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
            <Text style={styles.shareText}>Share Registry</Text>
          </TouchableOpacity>
          
          <Text style={styles.sectionTitle}>Items ({stats.total_items})</Text>
        </View>
      }
      renderItem={renderItem}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff', flexGrow: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { marginBottom: 24 },
  title: { fontSize: 28, fontWeight: 'bold' },
  subtitle: { fontSize: 16, color: '#666', marginTop: 4 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 24 },
  statBox: { flex: 1, alignItems: 'center', backgroundColor: '#f5f5f5', padding: 12, borderRadius: 8, marginHorizontal: 4 },
  statVal: { fontSize: 18, fontWeight: 'bold' },
  statLabel: { fontSize: 12, color: '#666', marginTop: 4 },
  shareBtn: { backgroundColor: '#000', padding: 16, borderRadius: 8, alignItems: 'center', marginBottom: 24 },
  shareText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  itemCard: { flexDirection: 'row', backgroundColor: '#f9f9f9', padding: 12, borderRadius: 8, marginBottom: 12, alignItems: 'center' },
  image: { width: 60, height: 60, borderRadius: 8, marginRight: 12 },
  itemDetails: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: '500' },
  itemPrice: { fontSize: 14, color: '#666', marginTop: 4 },
  itemStatus: { fontSize: 12, color: '#888', marginTop: 4 },
  contributeBtn: { backgroundColor: '#e0e0e0', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  contributeText: { fontWeight: '600' }
});
