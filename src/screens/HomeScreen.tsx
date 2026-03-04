import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, TextInput, Dimensions, Modal, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: any) {
  const [showNoti, setShowNoti] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedSize, setSelectedSize] = useState('12cm');

  const SIZES = ['12cm', '14cm', '16cm', '18cm', '20cm'];

  const bestSaleItems = [
    { id: 'b1', name: 'Bông lan Trứng muối', price: '120.000đ', image: require('../assets/images/bong_lan_trungmuoi.png'), desc: 'Bánh bông lan trứng muối với sốt bơ chảy đặc biệt, chà bông gà cay và trứng muối loại 1.' },
    { id: 'k1', name: 'Bánh Chân Dung Chibi', price: '150.000đ', image: require('../assets/images/banh_kem_chi_bi.png'), desc: 'Mẫu bánh sinh nhật vẽ hình chibi theo yêu cầu, nướng mới mỗi ngày.' },
    { id: 't1', name: 'Tiramisu Cacao', price: '90.000đ', image: require('../assets/images/tira_cacao.png'), desc: 'Lớp phô mai Mascarpone mềm mịn hòa quyện cốt bánh thấm đẫm cà phê.' },
  ];

  const openDetail = (product: any) => {
    setSelectedProduct(product);
    setSelectedSize('12cm');
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.brandName}>Sweetie Bakery</Text>
          <Text style={styles.slogan}>Gói trọn yêu thương trong từng lớp bánh</Text>
        </View>
        <TouchableOpacity onPress={() => setShowNoti(true)}>
          <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1827/1827347.png' }} style={styles.notiIcon} />
          <View style={styles.redDot} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* SEARCH BOX */}
        <View style={styles.searchBox}>
          <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/622/622669.png' }} style={styles.searchIcon} />
          <TextInput placeholder="Tìm bánh ngon ngay..." style={styles.searchInput} />
        </View>

        {/* SALE BANNER */}
        <View style={styles.saleBanner}>
          <View>
            <Text style={styles.saleTitle}>GIẢM 30%</Text>
            <Text style={styles.saleSub}>Đơn hàng đầu tiên</Text>
            <View style={styles.saleCode}><Text style={{ fontWeight: 'bold' }}>SWBAKER30</Text></View>
          </View>
          <Image source={require('../assets/images/banh_kem_matcha.png')} style={styles.saleImg} />
        </View>

        {/* BEST SALE - ĐỒNG BỘ STYLE VỚI MENU */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🔥 Best Saler</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Menu')}>
            <Text style={styles.seeAll}>Xem tất cả ></Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 20 }}>
          {bestSaleItems.map(item => (
            <TouchableOpacity key={item.id} style={styles.card} activeOpacity={0.8} onPress={() => openDetail(item)}>
              <Image source={item.image} style={styles.image} />
              <View style={styles.cardInfo}>
                <Text numberOfLines={1} style={styles.name}>{item.name}</Text>
                {/* DÒNG ĐÁNH GIÁ & LƯỢT BÁN ĐỒNG BỘ */}
                <Text style={styles.ratingText}>⭐ 5.0 | Đã bán 100+</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* KHUNG CAM KẾT */}
        <View style={styles.trustSection}>
          <View style={styles.trustItem}>
             <View style={styles.trustIconBox}><Text style={{fontSize: 20}}>✅</Text></View>
             <Text style={styles.trustTitle}>Bánh Tươi</Text>
          </View>
          <View style={styles.trustItem}>
             <View style={styles.trustIconBox}><Text style={{fontSize: 20}}>🚚</Text></View>
             <Text style={styles.trustTitle}>Giao Nhanh</Text>
          </View>
          <View style={styles.trustItem}>
             <View style={styles.trustIconBox}><Text style={{fontSize: 20}}>🛡️</Text></View>
             <Text style={styles.trustTitle}>Uy Tín</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* MODAL CHI TIẾT SẢN PHẨM */}
      <Modal animationType="slide" visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFF' }}>
          <View style={styles.modalHeader}>
            <TouchableOpacity style={styles.backCircle} onPress={() => setModalVisible(false)}>
              <Text style={styles.backArrow}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Chi tiết sản phẩm</Text>
            <View style={{ width: 40 }} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {selectedProduct && (
              <View style={styles.modalBody}>
                <Image source={selectedProduct.image} style={styles.bigImg} resizeMode="cover" />
                <View style={{ padding: 16 }}>
                  <Text style={styles.detailName}>{selectedProduct.name}</Text>

                  {/* THÔNG TIN PHỤ TRONG MODAL */}
                  <Text style={styles.modalRating}>⭐ 5.0 (150 đánh giá) | Đã bán 100+</Text>

                  <Text style={styles.detailPrice}>{selectedProduct.price}</Text>
                  <View style={styles.divider} />

                  <Text style={styles.label}>Kích cỡ bánh:</Text>
                  <View style={styles.sizeWrap}>
                    {SIZES.map(size => (
                      <TouchableOpacity
                        key={size}
                        style={[styles.sizeBox, selectedSize === size && styles.activeSize]}
                        onPress={() => setSelectedSize(size)}
                      >
                        <Text style={[styles.sizeText, selectedSize === size && styles.activeSizeText]}>{size}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  <Text style={styles.label}>Mô tả bánh:</Text>
                  <Text style={styles.descText}>{selectedProduct.desc}</Text>

                  <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.cartBtn} onPress={() => Alert.alert('🛒', 'Đã thêm vào giỏ!')}>
                      <Text style={styles.btnText}>GIỎ HÀNG</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.buyBtn}>
                      <Text style={styles.btnText}>MUA NGAY</Text>
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity style={styles.zaloBtn}><Text style={styles.btnText}>LIÊN HỆ QUA ZALO</Text></TouchableOpacity>
                  <View style={{ height: 120 }} />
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
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { padding: 20, flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#EEE' },
  brandName: { fontSize: 24, fontWeight: 'bold', color: '#1E88E5' },
  slogan: { fontSize: 12, color: '#666', fontStyle: 'italic' },
  notiIcon: { width: 26, height: 26, tintColor: '#1E88E5' },
  redDot: { width: 10, height: 10, backgroundColor: '#FF424E', borderRadius: 5, position: 'absolute', right: 0, top: 0, borderWidth: 2, borderColor: '#FFF' },
  searchBox: { flexDirection: 'row', margin: 20, backgroundColor: '#F1F3F5', borderRadius: 10, padding: 12, alignItems: 'center' },
  searchIcon: { width: 18, height: 18, marginRight: 10, tintColor: '#999' },
  searchInput: { flex: 1 },
  saleBanner: { margin: 20, padding: 20, backgroundColor: '#1E88E5', borderRadius: 15, flexDirection: 'row', justifyContent: 'space-between', elevation: 3 },
  saleTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  saleSub: { color: '#E3F2FD' },
  saleCode: { backgroundColor: '#FFD600', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  saleImg: { width: 100, height: 100, borderRadius: 10 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 20, marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  seeAll: { color: '#1E88E5', fontSize: 12 },

  // CARD CĂN GIỮA TOÀN BỘ
  card: { width: 155, marginLeft: 20, backgroundColor: '#FFF', borderRadius: 12, padding: 10, borderWidth: 1, borderColor: '#1E88E5', alignItems: 'center' },
  image: { width: '100%', height: 125, borderRadius: 10 },
  cardInfo: { width: '100%', alignItems: 'center', marginTop: 10 },
  name: { fontWeight: 'bold', fontSize: 13, color: '#333', textAlign: 'center' },
  ratingText: { fontSize: 10, color: '#888', marginVertical: 4, textAlign: 'center' },
  price: { color: '#1E88E5', fontWeight: 'bold', fontSize: 15, textAlign: 'center' },

  trustSection: { flexDirection: 'row', marginHorizontal: 20, marginTop: 30, padding: 15, backgroundColor: '#FFF', borderRadius: 15, elevation: 3 },
  trustItem: { alignItems: 'center', flex: 1 },
  trustIconBox: { width: 45, height: 45, backgroundColor: '#E3F2FD', borderRadius: 22.5, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  trustTitle: { fontSize: 12, fontWeight: 'bold', color: '#333' },

  modalHeader: { height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  backCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F5F5F5', justifyContent: 'center', alignItems: 'center' },
  backArrow: { fontSize: 32, color: '#666', marginTop: -5 },
  modalTitle: { fontSize: 17, fontWeight: 'bold' },
  modalBody: { padding: 0 },
  bigImg: { width: width, height: width },
  detailName: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  modalRating: { fontSize: 12, color: '#888', marginVertical: 6 },
  detailPrice: { fontSize: 24, color: '#1E88E5', fontWeight: 'bold', marginVertical: 8 },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 15 },
  sizeWrap: { flexDirection: 'row', flexWrap: 'wrap', marginVertical: 10 },
  sizeBox: { borderWidth: 1, borderColor: '#DDD', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6, marginRight: 10, marginBottom: 10 },
  activeSize: { borderColor: '#1E88E5', backgroundColor: '#E3F2FD' },
  sizeText: { fontSize: 13, color: '#333' },
  activeSizeText: { color: '#1E88E5', fontWeight: 'bold' },
  label: { marginTop: 12, fontWeight: 'bold', fontSize: 16 },
  descText: { color: '#666', lineHeight: 22 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  cartBtn: { flex: 1, backgroundColor: '#1E88E5', height: 48, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  buyBtn: { flex: 1, backgroundColor: '#FF424E', height: 48, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  zaloBtn: { backgroundColor: '#00BFA5', height: 48, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 15 },
  btnText: { color: '#FFF', fontWeight: 'bold' },
});