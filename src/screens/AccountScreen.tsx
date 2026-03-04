import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Image, Dimensions, StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function AccountScreen() {
  // --- SỬ DỤNG ẢNH story.jpg TỪ THƯ MỤC ASSETS THEO ẢNH BẠN GỬI ---
  const userAvatar = require('../assets/images/story.jpg');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* KHUNG XANH THẲNG VÀ GỌN THEO GIAO DIỆN MỚI */}
      <View style={styles.blueHeader}>
        <View style={styles.headerTop}>
           <Text style={styles.headerTitle}>HỒ SƠ CỦA TÔI</Text>
           <View style={{flexDirection: 'row'}}>
              <TouchableOpacity style={styles.headerBtn}><Text>💼</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.headerBtn, {marginLeft: 10}]}><Text>⚙️</Text></TouchableOpacity>
           </View>
        </View>

        {/* THÔNG TIN NGƯỜI DÙNG VỚI ẢNH story.jpg */}
        <View style={styles.userProfile}>
          <View style={styles.avatarContainer}>
            <Image
              source={userAvatar}
              style={styles.avatarImg}
            />
            <View style={styles.cameraIcon}><Text style={{fontSize: 10}}>📷</Text></View>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Thuận Trần</Text>
            <Text style={styles.userEmail}>thuantran1407@gmail.com</Text>
            <View style={styles.rankBadge}>
              <Text style={styles.rankText}>THÀNH VIÊN KIM CƯƠNG 💎</Text>
            </View>
          </View>
        </View>

        {/* THANH THỐNG KÊ NHANH TRONG KHUNG XANH */}
        <View style={styles.quickStats}>
           <View style={styles.statItem}><Text style={styles.statVal}>1.250k</Text><Text style={styles.statLabel}>Ví Pay</Text></View>
           <View style={styles.statDivider} />
           <View style={styles.statItem}><Text style={styles.statVal}>850</Text><Text style={styles.statLabel}>S-Xu</Text></View>
           <View style={styles.statDivider} />
           <View style={styles.statItem}><Text style={styles.statVal}>5</Text><Text style={styles.statLabel}>Voucher</Text></View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>

        {/* KHỐI ĐƠN HÀNG CỦA TÔI */}
        <View style={styles.sectionCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Đơn hàng của tôi</Text>
            <TouchableOpacity><Text style={styles.seeAll}>Lịch sử mua hàng ›</Text></TouchableOpacity>
          </View>
          <View style={styles.orderIcons}>
             <StatusBox icon="📄" label="Chờ xác nhận" badge={1} />
             <StatusBox icon="📦" label="Chờ lấy hàng" />
             <StatusBox icon="🚚" label="Đang giao" badge={2} />
             <StatusBox icon="🌟" label="Đánh giá" />
          </View>
        </View>

        {/* DANH SÁCH MENU TIỆN ÍCH */}
        <View style={styles.menuBox}>
           <MenuRow icon="📍" title="Địa chỉ giao hàng" />
           <MenuRow icon="🛡️" title="Bảo mật tài khoản" />
           <MenuRow icon="📞" title="Trung tâm hỗ trợ" />
        </View>

        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>ĐĂNG XUẤT</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// Component phụ cho Trạng thái đơn hàng
const StatusBox = ({ icon, label, badge }) => (
  <TouchableOpacity style={styles.statusBox}>
    <View>
      <Text style={{fontSize: 26}}>{icon}</Text>
      {badge && <View style={styles.badge}><Text style={styles.badgeText}>{badge}</Text></View>}
    </View>
    <Text style={styles.statusLabel}>{label}</Text>
  </TouchableOpacity>
);

// Component phụ cho Dòng menu
const MenuRow = ({ icon, title }) => (
  <TouchableOpacity style={styles.menuItem}>
    <View style={{flexDirection: 'row', alignItems: 'center'}}>
      <View style={styles.menuIconCircle}><Text style={{fontSize: 18}}>{icon}</Text></View>
      <Text style={styles.menuTitle}>{title}</Text>
    </View>
    <Text style={{color: '#CCC', fontSize: 18}}>›</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F3F7' },
  blueHeader: {
    backgroundColor: '#1E88E5',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 30,
    // Header thẳng tuyệt đối theo yêu cầu
  },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  headerBtn: { width: 35, height: 35, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 10, justifyContent: 'center', alignItems: 'center' },

  userProfile: { flexDirection: 'row', alignItems: 'center' },
  avatarContainer: { position: 'relative' },
  avatarImg: { width: 75, height: 75, borderRadius: 37.5, borderWidth: 3, borderColor: 'rgba(255,255,255,0.3)' },
  cameraIcon: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#FFF', borderRadius: 10, width: 22, height: 22, justifyContent: 'center', alignItems: 'center' },

  userInfo: { marginLeft: 15 },
  userName: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  userEmail: { color: 'rgba(255,255,255,0.8)', fontSize: 13 },
  rankBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 15, marginTop: 5, alignSelf: 'flex-start' },
  rankText: { color: '#FFF', fontSize: 9, fontWeight: 'bold' },

  quickStats: { flexDirection: 'row', marginTop: 25, justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statVal: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  statLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 11 },
  statDivider: { width: 1, height: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignSelf: 'center' },

  sectionCard: { backgroundColor: '#FFF', marginHorizontal: 15, marginTop: 20, borderRadius: 15, padding: 20, elevation: 4 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  seeAll: { fontSize: 12, color: '#1E88E5' },
  orderIcons: { flexDirection: 'row', justifyContent: 'space-between' },
  statusBox: { alignItems: 'center', flex: 1 },
  statusLabel: { fontSize: 10, color: '#666', marginTop: 8 },
  badge: { position: 'absolute', right: 5, top: -5, backgroundColor: '#FF424E', borderRadius: 10, paddingHorizontal: 5, borderWidth: 1, borderColor: '#FFF' },
  badgeText: { color: '#FFF', fontSize: 9, fontWeight: 'bold' },

  menuBox: { marginHorizontal: 15, marginTop: 15, backgroundColor: '#FFF', borderRadius: 15, paddingVertical: 5 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderBottomWidth: 0.5, borderBottomColor: '#F0F0F0' },
  menuIconCircle: { width: 34, height: 34, backgroundColor: '#F0F7FF', borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  menuTitle: { marginLeft: 15, fontSize: 14, color: '#333' },

  logoutBtn: { margin: 25, height: 45, borderRadius: 10, borderWidth: 1.2, borderColor: '#FF424E', justifyContent: 'center', alignItems: 'center' },
  logoutText: { color: '#FF424E', fontWeight: 'bold', fontSize: 15 }
});