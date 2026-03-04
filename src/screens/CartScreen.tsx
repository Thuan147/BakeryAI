import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, Alert, Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function CartScreen() {
  // DỮ LIỆU MẶC ĐỊNH
  const [cartItems, setCartItems] = useState([
    { id: 'b1', name: 'Bông lan Trứng muối Special', price: 120000, size: '16cm', quantity: 1, image: require('../assets/images/bong_lan_trungmuoi.png'), checked: true },
    { id: 't1', name: 'Tiramisu Cacao Italy', price: 90000, size: '12cm', quantity: 2, image: require('../assets/images/tira_cacao.png'), checked: true },
    { id: 'k2', name: 'Bánh Kem Matcha Nhật Bản', price: 260000, size: '20cm', quantity: 1, image: require('../assets/images/banh_kem_matcha.png'), checked: false },
  ]);

  // LOGIC ĐẢO TRẠNG THÁI CHECKBOX CHUẨN
  const toggleCheck = (id: string) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const updateQty = (id: string, delta: number) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        (item.id === id && (item.quantity + delta >= 1)) ? { ...item, quantity: item.quantity + delta } : item
      )
    );
  };

  // TÍNH TIỀN CHỈ CHO MÓN ĐƯỢC CHỌN
  const subTotal = cartItems.reduce((sum, item) => item.checked ? sum + (item.price * item.quantity) : sum, 0);
  const shipFee = subTotal > 0 ? 15000 : 0;
  const totalAmount = subTotal + shipFee;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Giỏ hàng ({cartItems.length})</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 150 }}>
        <View style={styles.addressSection}>
           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontSize: 24 }}>📍</Text>
              <View style={{ marginLeft: 12 }}>
                 <Text style={styles.userName}>Nguyễn Văn A | 0901 234 xxx</Text>
                 <Text style={styles.userAddr}>123 Đường ABC, Quận 1, TP. Hồ Chí Minh</Text>
              </View>
           </View>
        </View>

        <View style={{ paddingHorizontal: 15 }}>
          {cartItems.map((item) => (
            <View key={item.id} style={styles.cartCard}>
              {/* PHẦN SỬA LỖI: Ô CHECKBOX PHẢN HỒI TỨC THÌ */}
              <TouchableOpacity
                activeOpacity={0.7}
                style={item.checked ? styles.checkBoxActive : styles.checkBoxEmpty}
                onPress={() => toggleCheck(item.id)}
              >
                {item.checked && <Text style={styles.checkMark}>✓</Text>}
              </TouchableOpacity>

              <Image source={item.image} style={styles.itemImg} />

              <View style={styles.itemInfo}>
                <Text numberOfLines={1} style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemSize}>Phân loại: {item.size}</Text>
                <Text style={styles.itemPrice}>{item.price.toLocaleString()}đ</Text>

                <View style={styles.qtyRow}>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(item.id, -1)}><Text>-</Text></TouchableOpacity>
                  <Text style={styles.qtyText}>{item.quantity}</Text>
                  <TouchableOpacity style={[styles.qtyBtn, styles.qtyBtnPlus]} onPress={() => updateQty(item.id, 1)}><Text style={{color:'#FFF'}}>+</Text></TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.summaryBox}>
           <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Tổng cộng thành tiền</Text>
              <Text style={styles.totalPriceValue}>{totalAmount.toLocaleString()}đ</Text>
           </View>
        </View>

        <View style={styles.trustBox}>
           <Text style={styles.trustTitle}>🛡️ Sweetie Bakery Cam Kết</Text>
           <Text style={styles.trustText}>• Bánh mới nướng mỗi ngày, tươi ngon 100%</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerLeft}>
           <Text style={styles.finalPrice}>{totalAmount.toLocaleString()}đ</Text>
        </View>
        <TouchableOpacity style={styles.buyBtn} onPress={() => Alert.alert("Sweetie Bakery", "Xác nhận mua hàng?")}>
           <Text style={styles.buyText}>MUA HÀNG</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5' },
  header: { height: 60, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#EEE' },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  addressSection: { backgroundColor: '#FFF', padding: 18, marginBottom: 12 },
  userName: { fontWeight: 'bold', fontSize: 16 },
  userAddr: { fontSize: 13, color: '#777', marginTop: 5 },

  // KHUNG TO
  cartCard: { flexDirection: 'row', backgroundColor: '#FFF', padding: 15, borderRadius: 12, marginBottom: 15, alignItems: 'center', elevation: 3 },

  // STYLE CHECKBOX ĐÃ FIX LỖI KHỰNG MÀU
  checkBoxActive: { width: 26, height: 26, backgroundColor: '#1E88E5', borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
  checkBoxEmpty: { width: 26, height: 26, borderWidth: 2, borderColor: '#DDD', backgroundColor: '#FFF', borderRadius: 6 },
  checkMark: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },

  itemImg: { width: 100, height: 100, borderRadius: 10, marginLeft: 12 },
  itemInfo: { flex: 1, marginLeft: 15 },
  itemName: { fontSize: 16, fontWeight: 'bold' },
  itemSize: { fontSize: 13, color: '#999', marginVertical: 5 },
  itemPrice: { fontSize: 17, fontWeight: 'bold', color: '#1E88E5' }, // Màu xanh
  qtyRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  qtyBtn: { width: 32, height: 32, borderWidth: 1, borderColor: '#EEE', alignItems: 'center', justifyContent: 'center', borderRadius: 6 },
  qtyBtnPlus: { backgroundColor: '#1E88E5', borderColor: '#1E88E5' },
  qtyText: { paddingHorizontal: 18, fontWeight: 'bold', fontSize: 16 },
  summaryBox: { backgroundColor: '#FFF', padding: 18, marginTop: 5 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { fontSize: 18, fontWeight: 'bold' },
  totalPriceValue: { fontSize: 20, fontWeight: 'bold', color: '#1E88E5' }, // Màu xanh
  trustBox: { margin: 15, padding: 18, backgroundColor: '#E3F2FD', borderRadius: 12 },
  trustTitle: { fontWeight: 'bold', color: '#1E88E5' },
  trustText: { fontSize: 13, color: '#444' },
  footer: { position: 'absolute', bottom: 0, width: width, height: 85, backgroundColor: '#FFF', flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#EEE' },
  footerLeft: { flex: 1, justifyContent: 'center', alignItems: 'flex-end', paddingRight: 25 },
  finalPrice: { fontSize: 24, fontWeight: 'bold', color: '#1E88E5' }, // Màu xanh
  buyBtn: { backgroundColor: '#1E88E5', width: 150, justifyContent: 'center', alignItems: 'center' },
  buyText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 }
});