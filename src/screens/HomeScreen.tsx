import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, TextInput, FlatList, Dimensions, Alert, Modal, Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- IMPORT DỮ LIỆU & STORE ---
import { getBestSellers } from '../constants/products';
import { ProductCard } from '../components/ProductCard';
import { useCartStore } from '../store/useCartStore';

const { width } = Dimensions.get('window');

const BANNERS = [
  { id: '1', title: 'Bento Vẽ Tay', sub: 'Thiết kế theo yêu cầu', color: '#E3F2FD', img: 'https://cdn-icons-png.flaticon.com/512/3014/3014534.png' },
  { id: '2', title: 'Bông Lan Phô Mai', sub: 'Vị béo ngậy khó cưỡng', color: '#F0F7FF', img: 'https://cdn-icons-png.flaticon.com/512/2674/2674067.png' },
  { id: '3', title: 'Combo Sinh Nhật', sub: 'Tiết kiệm đến 15%', color: '#FFF9C4', img: 'https://cdn-icons-png.flaticon.com/512/3168/3168661.png' },
];

export default function HomeScreen({ navigation }: any) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('12cm');
  const SIZES = ['12cm', '14cm', '16cm', '18cm', '20cm'];

  const cart = useCartStore((state: any) => state.cart);
  const addItem = useCartStore((state: any) => state.addItem);
  const totalItems = cart.reduce((s: number, i: any) => s + i.quantity, 0);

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
    Linking.openURL('https://zalo.me/0901234567').catch(() => Alert.alert('Lỗi', 'Không thể mở Zalo.'));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>Sweetie Bakery</Text>
          <Text style={styles.slogan}>Bánh tươi vẽ tay mỗi ngày 🧁</Text>
        </View>
        <TouchableOpacity style={styles.cartIcon} onPress={() => navigation.navigate('Cart')}>
          <Text style={{fontSize: 22}}>🛒</Text>
          {totalItems > 0 && (
            <View style={styles.badge}><Text style={styles.badgeText}>{totalItems}</Text></View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Text style={{marginRight: 10}}>🔍</Text>
            <TextInput placeholder="Tìm bánh bento, bông lan..." style={{flex: 1}} />
          </View>
        </View>

        <FlatList
          data={BANNERS}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.bannerCard, { backgroundColor: item.color }]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.bannerTitle}>{item.title}</Text>
                <Text style={styles.bannerSub}>{item.sub}</Text>
                <TouchableOpacity style={styles.bannerBtn} onPress={() => navigation.navigate('Menu')}>
                  <Text style={styles.bannerBtnText}>Khám phá</Text>
                </TouchableOpacity>
              </View>
              <Image source={{ uri: item.img }} style={styles.bannerImg} />
            </View>
          )}
        />

        <View style={styles.categoryGrid}>
          {['Bento', 'Bông lan', 'Bánh kem', 'Tiramisu'].map((name, index) => (
            <TouchableOpacity key={index} style={styles.catItem} onPress={() => navigation.navigate('Menu')}>
              <View style={styles.catIconBox}><Text style={{fontSize: 24}}>🍰</Text></View>
              <Text style={styles.catName}>{name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🔥 Bán chạy nhất</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Menu')}><Text style={styles.seeAll}>Tất cả ></Text></TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 20 }}>
          {getBestSellers().map(item => (
            <ProductCard key={item.id} item={item} onPress={(p:any) => openDetail(p)} />
          ))}
        </ScrollView>

        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>Thông tin cửa hàng</Text>
          <View style={styles.contactCard}>
            <View style={styles.contactRow}>
              <Text style={styles.contactIcon}>📍</Text>
              <Text style={styles.contactText}>123 Đường Bánh Ngọt, Quận 1, TP.HCM</Text>
            </View>
            <View style={styles.contactRow}>
              <Text style={styles.contactIcon}>📞</Text>
              <Text style={styles.contactText}>Hotline: 090 123 4567</Text>
            </View>
            <View style={styles.socialButtons}>
              <TouchableOpacity style={styles.socialBtn} onPress={() => Alert.alert('Gọi', '0901234567')}>
                <Text style={styles.socialBtnText}>GỌI ĐIỆN</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.socialBtn, {backgroundColor: '#00BFA5'}]} onPress={handleZalo}>
                <Text style={styles.socialBtnText}>ZALO CHAT</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* MODAL CHI TIẾT ĐÃ SỬA LỖI */}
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
              <View>
                <Image source={selectedProduct.image} style={styles.bigImg} />
                <View style={{ padding: 16 }}>
                  <Text style={styles.detailTitle}>{selectedProduct.name}</Text>
                  <Text style={styles.detailPrice}>{selectedProduct.price}</Text>
                  <View style={styles.divider} />

                  <Text style={styles.label}>Mô tả bánh:</Text>
                  <Text style={styles.descriptionText}>{selectedProduct.desc}</Text>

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

                  <Text style={styles.label}>Số lượng:</Text>
                  <View style={styles.qtyRow}>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(Math.max(1, quantity - 1))}><Text style={styles.qtyBtnText}>-</Text></TouchableOpacity>
                    <Text style={styles.qtyValue}>{quantity}</Text>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(quantity + 1)}><Text style={styles.qtyBtnText}>+</Text></TouchableOpacity>
                  </View>

                  <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
                      <Text style={styles.cartBtnText}>THÊM GIỎ</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.buyBtn} onPress={() => {setModalVisible(false); navigation.navigate('Cart')}}>
                      <Text style={styles.buyBtnText}>MUA NGAY</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.zaloBtn} onPress={handleZalo}>
                      <Text style={styles.zaloBtnText}>ZALO</Text>
                    </TouchableOpacity>
                  </View>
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
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { fontSize: 26, fontWeight: 'bold', color: '#1E88E5' },
  slogan: { fontSize: 12, color: '#90A4AE', marginTop: 2 },
  cartIcon: { width: 48, height: 48, backgroundColor: '#F0F7FF', borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: -2, right: -2, backgroundColor: '#FF424E', borderRadius: 10, width: 20, height: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFF' },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  searchSection: { paddingHorizontal: 20, marginVertical: 10 },
  searchBar: { flexDirection: 'row', backgroundColor: '#F5F7FA', borderRadius: 15, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: '#ECEFF1' },
  bannerCard: { width: width - 40, marginHorizontal: 20, padding: 20, borderRadius: 25, flexDirection: 'row', alignItems: 'center', marginTop: 15, elevation: 4 },
  bannerTitle: { fontSize: 20, fontWeight: 'bold', color: '#37474F' },
  bannerSub: { fontSize: 13, color: '#546E7A', marginTop: 5 },
  bannerBtn: { backgroundColor: '#1E88E5', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 10, marginTop: 15, alignSelf: 'flex-start' },
  bannerBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 12 },
  bannerImg: { width: 100, height: 100, resizeMode: 'contain' },
  categoryGrid: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 25, marginVertical: 25 },
  catItem: { alignItems: 'center' },
  catIconBox: { width: 60, height: 60, backgroundColor: '#F0F7FF', borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 8, borderWidth: 1, borderColor: '#E3F2FD' },
  catName: { fontSize: 13, fontWeight: '600', color: '#455A64' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 10, marginBottom: 15, alignItems: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#263238' },
  seeAll: { color: '#1E88E5', fontWeight: 'bold', fontSize: 13 },
  contactSection: { padding: 20, marginTop: 20 },
  contactCard: { backgroundColor: '#F0F7FF', padding: 20, borderRadius: 20, borderWidth: 1, borderColor: '#E3F2FD' },
  contactRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  contactIcon: { fontSize: 18, marginRight: 10 },
  contactText: { fontSize: 14, color: '#455A64', flex: 1 },
  socialButtons: { flexDirection: 'row', marginTop: 10, gap: 10 },
  socialBtn: { flex: 1, backgroundColor: '#1E88E5', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  socialBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 13 },

  // --- MODAL STYLES ---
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
  descriptionText: { fontSize: 13, color: '#546E7A', lineHeight: 20 },
  actionRow: { flexDirection: 'row', gap: 6, marginTop: 25, justifyContent: 'space-between' },
  cartBtn: { flex: 1.2, height: 42, borderRadius: 8, borderWidth: 1, borderColor: '#1E88E5', justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F7FF' },
  cartBtnText: { color: '#1E88E5', fontWeight: 'bold', fontSize: 10 },
  buyBtn: { flex: 1, height: 42, borderRadius: 8, backgroundColor: '#1E88E5', justifyContent: 'center', alignItems: 'center' },
  buyBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 10 },
  zaloBtn: { flex: 0.8, height: 42, borderRadius: 8, backgroundColor: '#00BFA5', justifyContent: 'center', alignItems: 'center' },
  zaloBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 10 },
});