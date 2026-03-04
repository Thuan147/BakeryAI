import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, Modal, Dimensions, Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

/* ===== DỮ LIỆU ĐẦY ĐỦ SẢN PHẨM ===== */
const DATA = {
  bong_lan: [
    { id: 'b1', name: 'Bông lan Trứng muối', price: '120.000đ', image: require('../assets/images/bong_lan_trungmuoi.png'), desc: 'Bánh bông lan trứng muối với sốt bơ chảy đặc biệt, chà bông gà cay và trứng muối loại 1.' },
    { id: 'b2', name: 'Bông lan Phô mai', price: '95.000đ', image: require('../assets/images/bong_lan_phomai.png'), desc: 'Cốt bánh mềm mịn như mây, kết hợp cùng lớp phô mai béo ngậy tan chảy.' },
    { id: 'b3', name: 'Bông lan Cuộn dâu', price: '110.000đ', image: require('../assets/images/bong_lan_dau.png'), desc: 'Sự kết hợp hoàn hảo giữa cốt bánh vani và mứt dâu tây tươi mát.' },
    { id: 'b4', name: 'Bông lan Kim sa', price: '135.000đ', image: require('../assets/images/bong_lan_kimsa.png'), desc: 'Nhân kim sa trứng muối tan chảy nồng nàn thơm bơ.' },
  ],
  banh_kem: [
    { id: 'k1', name: 'Bánh Chân Dung Chibi', price: '150.000đ', image: require('../assets/images/banh_kem_chi_bi.png'), desc: 'Mẫu bánh sinh nhật vẽ hình chibi theo yêu cầu. Cốt bánh gato 3 lớp kem tươi mịn màng.' },
    { id: 'k2', name: 'Bánh Kem Matcha', price: '260.000đ', image: require('../assets/images/banh_kem_matcha.png'), desc: 'Vị trà xanh Nhật Bản chát nhẹ đặc trưng hòa cùng lớp kem cheese béo ngậy.' },
    { id: 'k3', name: 'Bánh Kem Socola', price: '280.000đ', image: require('../assets/images/banh_kem_socola.png'), desc: 'Phủ lớp ganache socola cao cấp, bên trong là nhân hạt dẻ giòn tan.' },
    { id: 'k4', name: 'Bánh Kem Việt Quất', price: '290.000đ', image: require('../assets/images/banh_kem_vietquoc.png'), desc: 'Lớp mứt việt quất xen kẽ giữa các tầng bánh, màu sắc tự nhiên đẹp mắt.' },
  ],
  tiramisu: [
    { id: 't1', name: 'Tiramisu Cacao', price: '90.000đ', image: require('../assets/images/tira_cacao.png'), desc: 'Lớp phô mai Mascarpone mềm mại hòa quyện cùng cốt bánh thấm đẫm cà phê đậm đặc.' },
    { id: 't2', name: 'Tiramisu Trà Xanh', price: '95.000đ', image: require('../assets/images/tira_matcha.png'), desc: 'Sự biến tấu thú vị của Tiramisu truyền thống với bột Matcha thượng hạng.' },
    { id: 't3', name: 'Tiramisu Chanh Dây', price: '95.000đ', image: require('../assets/images/tira_chanhday.png'), desc: 'Vị chua của chanh dây giúp cân bằng độ béo của phô mai Mascarpone.' },
  ]
};

export default function MenuScreen() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('12cm');

  const SIZES = ['12cm', '14cm', '16cm', '18cm', '20cm'];

  const openDetail = (product: any) => {
    setSelectedProduct(product);
    setQuantity(1);
    setSelectedSize('12cm');
    setModalVisible(true);
  };

  const renderSection = (title: string, items: any[]) => {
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
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.headerArea}><Text style={styles.headerText}>Thực đơn Sweetie</Text></View>
        {renderSection('🥮 Bánh bông lan', DATA.bong_lan)}
        {renderSection('🎂 Bánh kem sinh nhật', DATA.banh_kem)}
        {renderSection('🍰 Bánh Tiramisu', DATA.tiramisu)}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* MODAL CHI TIẾT ĐÃ ĐỒNG BỘ RATING */}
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
                <Image source={selectedProduct.image} style={styles.bigImg} />
                <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
                  <Text style={styles.detailTitle}>{selectedProduct.name}</Text>

                  {/* DÒNG RATING ĐỒNG BỘ VỚI HOME */}
                  <View style={styles.ratingDetailRow}>
                    <Text style={styles.ratingDetailText}>⭐ 5.0 (150 đánh giá)</Text>
                    <View style={styles.verticalDivider} />
                    <Text style={styles.ratingDetailText}>Đã bán 100+</Text>
                  </View>

                  <Text style={styles.detailPrice}>{selectedProduct.price}</Text>
                  <View style={styles.divider} />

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
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(Math.max(1, quantity - 1))}><Text>-</Text></TouchableOpacity>
                    <Text style={styles.qtyValue}>{quantity}</Text>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(quantity + 1)}><Text>+</Text></TouchableOpacity>
                  </View>

                  <Text style={styles.label}>Mô tả bánh:</Text>
                  <Text style={styles.descriptionText}>{selectedProduct.desc}</Text>

                  <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.cartBtn} onPress={() => Alert.alert('🛒', 'Đã thêm vào giỏ!')}>
                      <Text style={styles.btnText}>GIỎ HÀNG</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.buyBtn}>
                      <Text style={styles.btnText}>MUA NGAY</Text>
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity style={styles.zaloBtn}><Text style={styles.btnText}>LIÊN HỆ QUA ZALO</Text></TouchableOpacity>
                  <View style={{ height: 100 }} />
                </View>
              </View>
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5FA' },
  headerArea: { padding: 20, backgroundColor: '#FFF', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#EEE' },
  headerText: { fontSize: 20, fontWeight: 'bold', color: '#1E88E5' },
  section: { backgroundColor: '#FFF', marginTop: 10, paddingVertical: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginLeft: 16, marginBottom: 15 },
  scrollContent: { paddingLeft: 16, paddingBottom: 10 },

  card: { width: 160, marginRight: 16, backgroundColor: '#FFF', borderRadius: 12, borderWidth: 1, borderColor: '#1E88E5', padding: 10, alignItems: 'center' },
  image: { width: '100%', height: 130, borderRadius: 10 },
  cardInfo: { marginTop: 8, alignItems: 'center', width: '100%' },
  name: { fontSize: 13, fontWeight: 'bold', color: '#333', textAlign: 'center' },
  ratingText: { fontSize: 10, color: '#888', marginVertical: 4, textAlign: 'center' },
  priceText: { fontSize: 16, fontWeight: 'bold', color: '#1E88E5', textAlign: 'center' },

  modalHeader: { height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  backCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F5F5F5', justifyContent: 'center', alignItems: 'center' },
  backArrow: { fontSize: 32, color: '#666', marginTop: -5 },
  modalTitle: { fontSize: 17, fontWeight: 'bold' },
  modalBody: { padding: 0 },
  bigImg: { width: '100%', height: 300, borderRadius: 0 },
  detailTitle: { fontSize: 22, fontWeight: 'bold', color: '#333' },

  // STYLE RATING ĐỒNG BỘ
  ratingDetailRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  ratingDetailText: { fontSize: 13, color: '#888' },
  verticalDivider: { width: 1, height: 12, backgroundColor: '#DDD', marginHorizontal: 10 },

  detailPrice: { fontSize: 24, fontWeight: 'bold', color: '#1E88E5', marginVertical: 8 },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 15 },
  label: { fontSize: 16, fontWeight: 'bold', marginTop: 15, marginBottom: 10 },
  descriptionText: { fontSize: 14, color: '#666', lineHeight: 22 },
  sizeWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  sizeBox: { padding: 8, borderWidth: 1, borderColor: '#DDD', borderRadius: 6, marginRight: 8, marginBottom: 8, minWidth: 65, alignItems: 'center' },
  activeSizeBox: { borderColor: '#1E88E5', backgroundColor: '#E3F2FD' },
  sizeText: { fontSize: 13 },
  activeSizeText: { color: '#1E88E5', fontWeight: 'bold' },
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { width: 35, height: 35, borderWidth: 1, borderColor: '#DDD', justifyContent: 'center', alignItems: 'center', borderRadius: 4 },
  qtyValue: { width: 50, textAlign: 'center', fontSize: 18, fontWeight: 'bold' },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 },
  cartBtn: { flex: 1, height: 48, backgroundColor: '#1E88E5', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  buyBtn: { flex: 1, height: 48, backgroundColor: '#FF424E', borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  zaloBtn: { height: 48, backgroundColor: '#00BFA5', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 15 },
  btnText: { color: '#FFF', fontWeight: 'bold' },
});