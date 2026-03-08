import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../store/useAuthStore';

export default function ProfileScreen() {
  const { user, isLoggedIn, login, logout } = useAuthStore();

  // Dữ liệu giả lập để test
  const mockLogin = () => {
    login({
      name: 'Nguyễn Văn Bakery',
      email: 'sweetie@bakery.com',
      avatar: 'https://cdn-icons-png.flaticon.com/512/147/147144.png',
      phone: '0901234567',
    });
  };

  const renderOption = (title: string, icon: string, onPress: () => void) => (
    <TouchableOpacity style={styles.optionItem} onPress={onPress}>
      <Text style={styles.optionIcon}>{icon}</Text>
      <Text style={styles.optionTitle}>{title}</Text>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER: THÔNG TIN CÁ NHÂN */}
        <View style={styles.profileHeader}>
          {isLoggedIn ? (
            <>
              <Image source={{ uri: user?.avatar }} style={styles.avatar} />
              <Text style={styles.userName}>{user?.name}</Text>
              <Text style={styles.userEmail}>{user?.email}</Text>
              <TouchableOpacity style={styles.editBtn}>
                <Text style={styles.editBtnText}>Chỉnh sửa hồ sơ</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.loginPrompt}>
              <Text style={styles.promptText}>Chào mừng bạn đến với Sweetie Bakery!</Text>
              <TouchableOpacity style={styles.loginBtn} onPress={mockLogin}>
                <Text style={styles.loginBtnText}>ĐĂNG NHẬP NGAY</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* CÁC TÙY CHỌN CHỨC NĂNG */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hoạt động của tôi</Text>
          {renderOption('Lịch sử đơn hàng', '🛍️', () => {})}
          {renderOption('Bánh yêu thích', '❤️', () => {})}
          {renderOption('Lịch sử tư vấn AI', '✨', () => Alert.alert('AI History', 'Tính năng đang phát triển theo Chương 5'))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cài đặt</Text>
          {renderOption('Địa chỉ giao hàng', '📍', () => {})}
          {renderOption('Thông báo', '🔔', () => {})}
          {renderOption('Hỗ trợ trực tuyến', '💬', () => {})}
        </View>

        {isLoggedIn && (
          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutBtnText}>Đăng xuất</Text>
          </TouchableOpacity>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  profileHeader: { backgroundColor: '#FFF', padding: 30, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#EEE' },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 15, borderWidth: 3, borderColor: '#1E88E5' },
  userName: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  userEmail: { fontSize: 14, color: '#666', marginTop: 5 },
  editBtn: { marginTop: 15, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, backgroundColor: '#E3F2FD' },
  editBtnText: { color: '#1E88E5', fontWeight: 'bold', fontSize: 13 },

  loginPrompt: { alignItems: 'center', padding: 20 },
  promptText: { fontSize: 16, color: '#666', marginBottom: 20, textAlign: 'center' },
  loginBtn: { backgroundColor: '#1E88E5', paddingHorizontal: 40, paddingVertical: 12, borderRadius: 10 },
  loginBtnText: { color: '#FFF', fontWeight: 'bold' },

  section: { backgroundColor: '#FFF', marginTop: 15, paddingVertical: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginLeft: 20, marginBottom: 10, marginTop: 5 },
  optionItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  optionIcon: { fontSize: 20, marginRight: 15 },
  optionTitle: { flex: 1, fontSize: 15, color: '#444' },
  arrow: { fontSize: 20, color: '#CCC' },

  logoutBtn: { margin: 25, height: 50, borderRadius: 10, borderWidth: 1, borderColor: '#FF424E', justifyContent: 'center', alignItems: 'center' },
  logoutBtnText: { color: '#FF424E', fontWeight: 'bold', fontSize: 16 },
});