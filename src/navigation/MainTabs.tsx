import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, Image, StyleSheet } from 'react-native';

// --- 1. IMPORT CÁC MÀN HÌNH ---
import HomeScreen from '../screens/HomeScreen';
import MenuScreen from '../screens/MenuScreen';
import AccountScreen from '../screens/AccountScreen';
import AssistantScreen from '../screens/AssistantScreen';
// Quan trọng: Phải import CartScreen từ thư mục screens để lấy dữ liệu mặc định đã làm
import CartScreen from '../screens/CartScreen';



const Tab = createBottomTabNavigator();

// --- XÓA HÀM CartScreen() TẠM THỜI Ở ĐÂY ĐỂ TRÁNH TRÙNG LẶP ---

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1E88E5',
        tabBarInactiveTintColor: '#90A4AE',
        tabBarStyle: { height: 65, paddingBottom: 10, paddingTop: 5 },
        tabBarIcon: ({ color }) => {
          let iconUri;

          // CẤU HÌNH BỘ ICON 3D
          if (route.name === 'Trang chủ') {
            iconUri = 'https://cdn-icons-png.flaticon.com/512/1946/1946436.png';
          } else if (route.name === 'Menu') {
            iconUri = 'https://cdn-icons-png.flaticon.com/512/3511/3511406.png';
          } else if (route.name === 'Chatbot') {
            iconUri = 'https://cdn-icons-png.flaticon.com/512/2040/2040946.png';
          } else if (route.name === 'Giỏ hàng') {
            iconUri = 'https://cdn-icons-png.flaticon.com/512/1170/1170678.png';
          } else if (route.name === 'Tài khoản') {
            iconUri = 'https://cdn-icons-png.flaticon.com/512/1144/1144760.png';
          }

          return (
            <Image
              source={{ uri: iconUri }}
              style={[
                styles.tabIcon,
                { tintColor: color } // Tự động đổi màu xanh khi nhấn
              ]}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Trang chủ" component={HomeScreen} />
      <Tab.Screen name="Menu" component={MenuScreen} />
      <Tab.Screen name="Chatbot" component={AssistantScreen} />
      {/* 2. SỬ DỤNG COMPONENT CART SCREEN ĐÃ IMPORT */}
      <Tab.Screen name="Giỏ hàng" component={CartScreen} />
      <Tab.Screen name="Tài khoản" component={AccountScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabIcon: { width: 24, height: 24 }, // Kích thước chuẩn
});