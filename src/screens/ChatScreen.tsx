import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Định nghĩa kiểu dữ liệu tin nhắn
interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  time: string;
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Chào bạn! mình là trợ lý ảo của Sweetie Bakery. Bạn cần mình tư vấn mẫu bánh Bento hay Bông lan nào không? 🧁',
      sender: 'ai',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  // Hàm xử lý gửi tin nhắn
  const sendMessage = () => {
    if (inputText.trim() === '') return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Giả lập phản hồi từ AI (Sau này sẽ kết nối API ở Chương 5)
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Cảm ơn bạn! Để mình tìm mẫu bánh phù hợp nhất nhé. Bạn muốn bánh cho dịp gì (sinh nhật, kỷ niệm...)? ✨',
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={[styles.msgWrapper, item.sender === 'user' ? styles.userWrapper : styles.aiWrapper]}>
      {item.sender === 'ai' && (
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4712/4712035.png' }}
          style={styles.aiAvatar}
        />
      )}
      <View style={[styles.msgBubble, item.sender === 'user' ? styles.userBubble : styles.aiBubble]}>
        <Text style={[styles.msgText, item.sender === 'user' ? styles.userText : styles.aiText]}>
          {item.text}
        </Text>
        <Text style={styles.msgTime}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER CHAT */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Trợ lý Sweetie ✨</Text>
        <Text style={styles.headerStatus}>Đang trực tuyến</Text>
      </View>

      {/* DANH SÁCH TIN NHẮN */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.chatList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
      />

      {/* KHUNG NHẬP LIỆU */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Hỏi AI về bánh bento..."
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <Text style={styles.sendBtnText}>Gửi</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5' },
  header: { padding: 15, backgroundColor: '#FFF', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#EEE' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E88E5' },
  headerStatus: { fontSize: 12, color: '#4CAF50' },
  chatList: { padding: 15, paddingBottom: 20 },
  msgWrapper: { flexDirection: 'row', marginBottom: 15, maxWidth: '85%' },
  userWrapper: { alignSelf: 'flex-end' },
  aiWrapper: { alignSelf: 'flex-start' },
  aiAvatar: { width: 30, height: 30, borderRadius: 15, marginRight: 8, marginTop: 5 },
  msgBubble: { padding: 12, borderRadius: 18 },
  userBubble: { backgroundColor: '#1E88E5', borderBottomRightRadius: 2 },
  aiBubble: { backgroundColor: '#FFF', borderBottomLeftRadius: 2, elevation: 1 },
  msgText: { fontSize: 15, lineHeight: 20 },
  userText: { color: '#FFF' },
  aiText: { color: '#333' },
  msgTime: { fontSize: 10, color: '#999', marginTop: 4, alignSelf: 'flex-end' },
  inputContainer: { flexDirection: 'row', padding: 12, backgroundColor: '#FFF', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#EEE' },
  input: { flex: 1, backgroundColor: '#F1F3F5', borderRadius: 20, paddingHorizontal: 15, paddingVertical: 8, fontSize: 15, maxHeight: 100 },
  sendBtn: { marginLeft: 10, paddingHorizontal: 15 },
  sendBtnText: { color: '#1E88E5', fontWeight: 'bold', fontSize: 16 },
});