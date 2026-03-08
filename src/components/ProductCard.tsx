import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export const ProductCard = ({ item, onPress }: any) => (
  <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={() => onPress(item)}>
    <Image source={item.image} style={styles.image} />
    <View style={styles.cardInfo}>
      <Text numberOfLines={1} style={styles.name}>{item.name}</Text>
      <Text style={styles.ratingText}>⭐ 5.0 | Đã bán 100+</Text>
      <Text style={styles.price}>{item.price}</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: { width: 155, backgroundColor: '#FFF', borderRadius: 12, padding: 10, borderWidth: 1, borderColor: '#1E88E5', alignItems: 'center', marginRight: 15, elevation: 2 },
  image: { width: '100%', height: 125, borderRadius: 10 },
  cardInfo: { width: '100%', alignItems: 'center', marginTop: 10 },
  name: { fontWeight: 'bold', fontSize: 13, color: '#333', textAlign: 'center' },
  ratingText: { fontSize: 10, color: '#888', marginVertical: 4 },
  price: { color: '#1E88E5', fontWeight: 'bold', fontSize: 15 },
});