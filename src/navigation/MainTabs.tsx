import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, StyleSheet, Text } from 'react-native';

// --- IMPORT CÁC MÀN HÌNH ---
import HomeScreen from '../screens/HomeScreen';
import MenuScreen from '../screens/MenuScreen';
import ChatScreen from '../screens/ChatScreen';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';

// --- IMPORT STORE GIỎ HÀNG ---
import { useCartStore } from '../store/useCartStore';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  // Lấy tổng số lượng bánh để hiện Badge đỏ trên icon giỏ hàng
  const cart = useCartStore((state: any) => state.cart);
  const totalItems = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1E88E5',
        tabBarInactiveTintColor: '#90A4AE',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,

        // Cấu hình Icon dựa trên tên Route (Sử dụng tên tiếng Anh để logic sạch hơn)
        tabBarIcon: ({ color }) => {
          let iconUri = '';

          if (route.name === 'Home') {
            iconUri = 'https://cdn-icons-png.flaticon.com/512/1946/1946436.png';
          } else if (route.name === 'Menu') {
            iconUri = 'https://cdn-icons-png.flaticon.com/512/3511/3511406.png';
          } else if (route.name === 'Chatbot') {
            iconUri = 'https://cdn-icons-png.flaticon.com/512/2040/2040946.png';
          } else if (route.name === 'Cart') {
            iconUri = 'https://cdn-icons-png.flaticon.com/512/1170/1170678.png';
          } else if (route.name === 'Profile') {
            iconUri = 'https://cdn-icons-png.flaticon.com/512/1144/1144760.png';
          }

          return (
            <Image
              source={{ uri: iconUri }}
              style={[styles.tabIcon, { tintColor: color }]}
            />
          );
        },
      })}
    >
      {/* CẤU TRÚC: name (để lập trình) - options (để hiển thị cho người dùng) */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: 'Trang chủ' }}
      />

      <Tab.Screen
        name="Menu"
        component={MenuScreen}
        options={{ tabBarLabel: 'Thực đơn' }}
      />

      <Tab.Screen
        name="Chatbot"
        component={ChatScreen}
        options={{ tabBarLabel: 'Tư vấn AI' }}
      />

      <Tab.Screen
        name="Cart" // QUAN TRỌNG: Khớp với navigation.navigate('Cart') ở Home/Menu
        component={CartScreen}
        options={{
          tabBarLabel: 'Giỏ hàng',
          tabBarBadge: totalItems > 0 ? totalItems : undefined, // Hiện số lượng bánh
          tabBarBadgeStyle: styles.badgeStyle
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarLabel: 'Tài khoản' }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    paddingBottom: 12,
    paddingTop: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    elevation: 8, // Tạo bóng đổ nhẹ cho thanh Tab
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  tabIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  badgeStyle: {
    backgroundColor: '#FF424E',
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: -2,
  }
});