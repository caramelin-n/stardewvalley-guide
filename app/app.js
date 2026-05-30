import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { villagers } from '../data/villagers.js';

export default function App() {
  const [filter, setFilter] = useState('bachelorette');

  const filteredData = villagers.filter(v => v.type === filter);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Pelican Town Guide</Text>
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, filter === 'bachelorette' && styles.activeTab]}
          onPress={() => setFilter('bachelorette')}
        >
          <Text style={styles.tabText}>Bachelorettes</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, filter === 'bachelor' && styles.activeTab]}
          onPress={() => setFilter('bachelor')}
        >
          <Text style={styles.tabText}>Bachelors</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={styles.infoContainer}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.birthday}>🎂 {item.birthday}</Text>
              <Text style={styles.loveTitle}>💖 Loves:</Text>
              <View style={styles.giftBadgeContainer}>
                {item.loves.map((gift, index) => (
                  <View key={index} style={styles.badge}>
                    <Text style={styles.badgeText}>{gift}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF0F5' }, // Fondo rosa pastel suave
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginVertical: 15, color: '#D87093' },
  tabContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 15 },
  tab: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 20, backgroundColor: '#FFE4E1', marginHorizontal: 5 },
  activeTab: { backgroundColor: '#FFB6C1' },
  tabText: { fontWeight: 'bold', color: '#4A4A4A' },
  card: { backgroundColor: '#FFF', marginHorizontal: 15, marginBottom: 15, borderRadius: 15, padding: 15, flexDirection: 'row', alignItems: 'center', elevation: 2 },
  avatar: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#F0F0F0' },
  infoContainer: { flex: 1, marginLeft: 15 },
  name: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  birthday: { fontSize: 14, color: '#888', marginVertical: 2 },
  loveTitle: { fontSize: 14, fontWeight: 'bold', color: '#FF69B4', marginTop: 5 },
  giftBadgeContainer: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 },
  badge: { backgroundColor: '#FFE4E1', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4, marginRight: 5, marginTop: 5 },
  badgeText: { fontSize: 12, color: '#C71585' }
});