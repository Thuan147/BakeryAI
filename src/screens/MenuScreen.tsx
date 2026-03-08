import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, Modal, Dimensions, Alert, Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- IMPORT DỮ LIỆU & STORE ---
import { PRODUCT_DATA } from '../constants/products';
import { useCartStore } from '../store/useCartStore';

const { width } = Dimensions.get('window');

export default function MenuScreen() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('12cm');

  const addItem = useCartStore((state: any) => state.addItem);
  const SIZES = ['12cm', '14cm', '16cm', '18cm', '20cm'];

  const openDetail = (product: any) => {
    setSelectedProduct(product);
    setQuantity(1);
    setSelectedSize('12cm');
    setModalVisible(true);
  };

  const handleAddToCart = () => {
    if (selectedProduct) {
      addItem({
        ...selectedProduct,
        quantity: quantity,
        size: selectedSize,
        cartId: `${selectedProduct.id}-${selectedSize}`
      });
      Alert.alert('Thành công ✨', `Đã thêm ${selectedProduct.name} vào giỏ!`);
      setModalVisible(false);
    }
  };

  const handleZalo = () => {
    const url = 'https://zalo.me/0901234567';
    Linking.openURL(url).catch(() => Alert.alert('Lỗi', 'Không thể mở Zalo.'));
  };

  const renderSection = (title: string, items: any[]) => {
    if (!items || items.length === 0) return null;
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {items.map((item) => (
            <TouchableOpacity key={item.id} style={styles.card} activeOpacity={0.8} onPress={() => openDetail(item)}>
              <Image source={item.image} style={styles.image} />
              <View style={styles.cardInfo}>
                <Text numberOfLines={1} style={styles.name}>{item.name}</Text>
                <Text style={styles.ratingText}>⭐ 5.0 | Đã bán 100+</Text>
                <Text style={styles.priceText}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.headerArea}><Text style={styles.headerText}>Thực đơn Sweetie ✨</Text></View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {renderSection('🥮 Bánh bông lan', PRODUCT_DATA.bong_lan)}
        {renderSection('🎂 Bánh kem sinh nhật', PRODUCT_DATA.banh_kem)}
        {renderSection('🍰 Bánh Tiramisu', PRODUCT_DATA.tiramisu)}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* MODAL CHI TIẾT SẢN PHẨM */}
      <Modal animationType="slide" visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFF' }}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.backCircle}>
              <Text style={styles.backArrow}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Chi tiết sản phẩm</Text>
            <View style={{ width: 40 }} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {selectedProduct && (
              <View style={styles.modalBody}>
                <Image source={selectedProduct.image} style={styles.bigImg} />
                <View style={{ padding: 16 }}>
                  <Text style={styles.detailTitle}>{selectedProduct.name}</Text>
                  <Text style={styles.detailPrice}>{selectedProduct.price}</Text>
                  <View style={styles.divider} />

                  {/* ĐÃ ĐƯA MÔ TẢ LÊN ĐẦU */}
                  <Text style={styles.label}>Mô tả bánh:</Text>
                  <Text style={styles.descriptionText}>{selectedProduct.desc}</Text>

                  {/* CHỌN SIZE */}
                  <Text style={styles.label}>Chọn kích cỡ:</Text>
                  <View style={styles.sizeWrap}>
                    {SIZES.map(size => (
                      <TouchableOpacity
                        key={size}
                        style={[styles.sizeBox, selectedSize === size && styles.activeSizeBox]}
                        onPress={() => setSelectedSize(size)}
                      >
                        <Text style={[styles.sizeText, selectedSize === size && styles.activeSizeText]}>{size}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  {/* SỐ LƯỢNG */}
                  <Text style={styles.label}>Số lượng:</Text>
                  <View style={styles.qtyRow}>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(Math.max(1, quantity - 1))}><Text style={styles.qtyBtnText}>-</Text></TouchableOpacity>
                    <Text style={styles.qtyValue}>{quantity}</Text>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(quantity + 1)}><Text style={styles.qtyBtnText}>+</Text></TouchableOpacity>
                  </View>

                  {/* HÀNG 3 NÚT BẤM DÀN NGANG */}
                  <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
                      <Text style={styles.cartBtnText}>THÊM VÀO GIỎ</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.buyBtn} onPress={() => Alert.alert('Mua ngay', 'Đang chuyển trang...')}>
                      <Text style={styles.buyBtnText}>MUA NGAY</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.zaloBtn} onPress={handleZalo}>
                      <Text style={styles.contactBtnText}>ZALO</Text>
                    </TouchableOpacity>
                  </View>

                  <View style={{ height: 50 }} />
                </View>
              </View>
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5FA' },
  headerArea: { padding: 12, backgroundColor: '#FFF', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#F0F7FF' },
  headerText: { fontSize: 20, fontWeight: 'bold', color: '#1E88E5' },
  section: { backgroundColor: '#FFF', marginTop: 8, paddingVertical: 12 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', marginLeft: 16, marginBottom: 10, color: '#37474F' },
  scrollContent: { paddingLeft: 16, paddingBottom: 5 },
  card: { width: 155, marginRight: 12, backgroundColor: '#FFF', borderRadius: 12, borderWidth: 1, borderColor: '#E3F2FD', padding: 8, elevation: 1 },
  image: { width: '100%', height: 120, borderRadius: 10 },
  cardInfo: { marginTop: 6, alignItems: 'center' },
  name: { fontSize: 12, fontWeight: 'bold', color: '#333' },
  ratingText: { fontSize: 9, color: '#90A4AE', marginVertical: 3 },
  priceText: { fontSize: 14, fontWeight: 'bold', color: '#1E88E5' },

  // Modal Detail Styles
  modalHeader: { height: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 },
  backCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#F5F5F5', justifyContent: 'center', alignItems: 'center' },
  backArrow: { fontSize: 28, color: '#666', marginTop: -4 },
  modalTitle: { fontSize: 16, fontWeight: 'bold' },
  bigImg: { width: '100%', height: 280, resizeMode: 'cover' },
  detailTitle: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  detailPrice: { fontSize: 22, fontWeight: 'bold', color: '#1E88E5', marginTop: 5 },
  divider: { height: 1, backgroundColor: '#ECEFF1', marginVertical: 12 },
  label: { fontSize: 14, fontWeight: 'bold', marginTop: 12, marginBottom: 8, color: '#37474F' },
  sizeWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  sizeBox: { padding: 6, borderWidth: 1, borderColor: '#CFD8DC', borderRadius: 6, marginRight: 6, marginBottom: 6, minWidth: 55, alignItems: 'center' },
  activeSizeBox: { borderColor: '#1E88E5', backgroundColor: '#F0F7FF' },
  sizeText: { fontSize: 12, color: '#455A64' },
  activeSizeText: { color: '#1E88E5', fontWeight: 'bold' },
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { width: 35, height: 35, borderWidth: 1, borderColor: '#CFD8DC', justifyContent: 'center', alignItems: 'center', borderRadius: 6 },
  qtyBtnText: { fontSize: 18, color: '#455A64' },
  qtyValue: { width: 45, textAlign: 'center', fontSize: 16, fontWeight: 'bold', color: '#1E88E5' },
  descriptionText: { fontSize: 13, color: '#546E7A', lineHeight: 20, marginBottom: 5 },

  // --- STYLE 3 NÚT TRÊN 1 HÀNG ---
  actionRow: { flexDirection: 'row', gap: 6, marginTop: 25, justifyContent: 'space-between' },
  cartBtn: { flex: 1.2, height: 42, borderRadius: 8, borderWidth: 1, borderColor: '#1E88E5', justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F7FF' },
  cartBtnText: { color: '#1E88E5', fontWeight: 'bold', fontSize: 10 },
  buyBtn: { flex: 1, height: 42, borderRadius: 8, backgroundColor: '#1E88E5', justifyContent: 'center', alignItems: 'center' },
  buyBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 10 },
  zaloBtn: { flex: 0.8, height: 42, borderRadius: 8, backgroundColor: '#00BFA5', justifyContent: 'center', alignItems: 'center' },
  contactBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 10 },
});