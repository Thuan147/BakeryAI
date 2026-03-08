import React, { useState } from 'react';
import { Modal, View, Text, Image, ScrollView, TouchableOpacity, TextInput, StyleSheet, Dimensions, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCartStore } from '../store/useCartStore';

const { width } = Dimensions.get('window');

export const ProductModal = ({ visible, product, onClose }: any) => {
  const [size, setSize] = useState('12cm');
  const [msg, setMsg] = useState('');
  const addToCart = useCartStore((state: any) => state.addToCart);

  if (!product) return null;

  return (
    <Modal animationType="slide" visible={visible} onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FFF' }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.back}><Text style={{fontSize: 30}}>‹</Text></TouchableOpacity>
          <Text style={styles.title}>Chi tiết bánh</Text>
          <View style={{width: 40}} />
        </View>
        <ScrollView>
          <Image source={product.image} style={styles.img} />
          <View style={{ padding: 20 }}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>{product.price}</Text>
            <Text style={styles.label}>Kích cỡ:</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {['12cm', '14cm', '16cm'].map(s => (
                <TouchableOpacity key={s} onPress={() => setSize(s)} style={[styles.sizeBox, size === s && styles.activeSize]}>
                  <Text style={{ color: size === s ? '#1E88E5' : '#333' }}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.label}>Lời nhắn Bento:</Text>
            <TextInput style={styles.input} placeholder="Viết lời nhắn..." value={msg} onChangeText={setMsg} multiline />
            <TouchableOpacity style={styles.buyBtn} onPress={() => {
              addToCart({ ...product, size, message: msg, quantity: 1 });
              Alert.alert('🛒', 'Đã thêm vào giỏ!');
              onClose();
            }}>
              <Text style={{ color: '#FFF', fontWeight: 'bold' }}>THÊM GIỎ HÀNG</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  back: { width: 40, height: 40, backgroundColor: '#F5F5F5', borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: 'bold' },
  img: { width: width, height: 300 },
  name: { fontSize: 22, fontWeight: 'bold' },
  price: { fontSize: 24, color: '#1E88E5', fontWeight: 'bold', marginVertical: 10 },
  label: { fontWeight: 'bold', marginTop: 15, marginBottom: 10 },
  sizeBox: { padding: 10, borderWidth: 1, borderColor: '#DDD', borderRadius: 8, marginRight: 10 },
  activeSize: { borderColor: '#1E88E5', backgroundColor: '#E3F2FD' },
  input: { borderWidth: 1, borderColor: '#DDD', borderRadius: 10, padding: 12, minHeight: 60 },
  buyBtn: { backgroundColor: '#1E88E5', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 30 }
});