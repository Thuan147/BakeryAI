import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AssistantScreen() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Xin chào! Tôi là Chatbot của Sweetie Bakery. 🤖\n\nBạn cần hỗ trợ về đặt bánh hay kiểm tra đơn hàng hỏa tốc 2h?',
      sender: 'bot'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);

  // --- Danh sách câu hỏi gợi ý để lấp đầy khoảng trống ---
  const quickReplies = [
    'Bánh tươi trong ngày ✅',
    'Giao hỏa tốc 2h 🚚',
    'Chính sách đổi trả 🛡️',
    'Mẫu bánh mới 🎂'
  ];

  const handleSend = (text: string) => {
    const messageToSend = text || inputText;
    if (messageToSend.trim() === '') return;

    const userMsg = { id: Date.now(), text: messageToSend, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: 'Sweetie đã nhận được yêu cầu! Chúng tôi cam kết bánh luôn tươi mới nướng mỗi ngày và sẽ phản hồi bạn ngay lập tức. 🛡️',
        sender: 'bot'
      };
      setMessages(prev => [...prev, botResponse]);
    }, 800);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.statusDot} />
        <Text style={styles.headerTitle}>Chatbot Sweetie</Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{flex: 1}}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={styles.chatBox}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map(msg => (
            <View key={msg.id} style={[styles.bubble, msg.sender === 'user' ? styles.userBubble : styles.botBubble]}>
              <Text style={msg.sender === 'user' ? styles.userText : styles.botText}>{msg.text}</Text>
            </View>
          ))}
        </ScrollView>

        {/* CÁC NÚT CÂU HỎI NHANH (QUICK REPLIES) */}
        <View style={{ backgroundColor: '#FFF' }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickReplyScroll}>
            {quickReplies.map((reply, index) => (
              <TouchableOpacity key={index} style={styles.replyBtn} onPress={() => handleSend(reply)}>
                <Text style={styles.replyText}>{reply}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder="Nhập câu hỏi..."
            value={inputText}
            onChangeText={setInputText}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={() => handleSend(inputText)}>
            <Text style={{color: '#FFF', fontWeight: 'bold'}}>Gửi</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { padding: 15, backgroundColor: '#FFF', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#EEE' },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4CAF50', marginRight: 8 },
  headerTitle: { fontSize: 17, fontWeight: 'bold', color: '#1E88E5' },
  chatBox: { padding: 15, paddingBottom: 10 },
  bubble: { padding: 12, borderRadius: 18, marginBottom: 12, maxWidth: '82%' },
  botBubble: { backgroundColor: '#E3F2FD', alignSelf: 'flex-start', borderBottomLeftRadius: 2 },
  userBubble: { backgroundColor: '#1E88E5', alignSelf: 'flex-end', borderBottomRightRadius: 2 },
  botText: { color: '#333', fontSize: 14 },
  userText: { color: '#FFF', fontSize: 14 },

  // STYLE NÚT GỢI Ý
  quickReplyScroll: { paddingHorizontal: 10, paddingVertical: 10 },
  replyBtn: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#1E88E5', marginRight: 8, backgroundColor: '#F0F7FF' },
  replyText: { color: '#1E88E5', fontSize: 12, fontWeight: '500' },

  inputArea: { flexDirection: 'row', padding: 12, backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: '#EEE', alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#F1F3F5', borderRadius: 25, paddingHorizontal: 18, height: 45 },
  sendBtn: { marginLeft: 10, backgroundColor: '#1E88E5', paddingHorizontal: 20, height: 45, borderRadius: 22.5, justifyContent: 'center' }
});