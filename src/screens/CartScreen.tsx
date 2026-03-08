import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCartStore } from '../store/useCartStore';

export default function CartScreen({ navigation }: any) {
  const { cart, updateQuantity, removeFromCart, getTotalPrice } = useCartStore();

  const renderItem = ({ item }: any) => (
    <View style={styles.cartCard}>
      <Image source={item.image} style={styles.itemImg} />
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemSize}>Kích cỡ: {item.size}</Text>
        <Text style={styles.itemPrice}>{item.price}</Text>

        <View style={styles.qtyRow}>
          <TouchableOpacity onPress={() => updateQuantity(item.cartId, -1)} style={styles.qtyBtn}>
            <Text style={styles.qtyBtnText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qtyText}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => updateQuantity(item.cartId, 1)} style={styles.qtyBtn}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => removeFromCart(item.cartId)} style={styles.deleteBtn}>
            <Text style={{ color: '#FF424E', fontWeight: 'bold' }}>Xóa</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Giỏ hàng của bạn 🛒</Text>
      </View>

      {cart.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>Chưa có bánh nào trong giỏ hết 😢</Text>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('Menu')}>
            <Text style={styles.backBtnText}>QUAY LẠI CHỌN BÁNH</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList data={cart} keyExtractor={(item) => item.cartId} renderItem={renderItem} contentContainerStyle={{ padding: 15 }} />
          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Tổng tiền:</Text>
              <Text style={styles.totalPrice}>{getTotalPrice()}</Text>
            </View>
            <TouchableOpacity style={styles.checkOutBtn} onPress={() => Alert.alert('Sweetie Bakery', 'Đã xác nhận đơn hàng!')}>
              <Text style={styles.checkOutText}>XÁC NHẬN </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginVertical: 20, color: '#1E88E5' },
  cartCard: { flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 15, padding: 12, marginBottom: 15, elevation: 2 },
  itemImg: { width: 90, height: 90, borderRadius: 10 },
  itemInfo: { flex: 1, marginLeft: 15 },
  itemName: { fontSize: 16, fontWeight: 'bold' },
  itemSize: { color: '#666', fontSize: 13, marginTop: 2 },
  itemMsg: { color: '#1E88E5', fontSize: 12, fontStyle: 'italic' },
  itemPrice: { fontSize: 16, color: '#1E88E5', fontWeight: 'bold', marginTop: 5 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  qtyBtn: { width: 30, height: 30, borderWidth: 1, borderColor: '#DDD', alignItems: 'center', justifyContent: 'center', borderRadius: 5 },
  qtyText: { marginHorizontal: 15, fontWeight: 'bold' },
  deleteBtn: { marginLeft: 'auto' },
  footer: { backgroundColor: '#FFF', padding: 20, borderTopLeftRadius: 25, borderTopRightRadius: 25, elevation: 10 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  totalLabel: { fontSize: 18, color: '#666' },
  totalPrice: { fontSize: 22, fontWeight: 'bold', color: '#FF424E' },
  checkOutBtn: { backgroundColor: '#1E88E5', height: 55, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  checkOutText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' }
});