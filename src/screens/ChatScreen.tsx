import { fetchGeminiResponse } from '../services/geminiApi';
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
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Định nghĩa kiểu dữ liệu tin nhắn
interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai'; // Khớp với interface trong ảnh của bạn
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Chào bạn! Mình là trợ lý ảo của Sweetie Bakery. Bạn cần tư vấn gì ạ? 🍰',
      sender: 'ai'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const handleSend = async () => {
    if (inputText.trim() === '' || isLoading) return;

    // Gửi tin nhắn của người dùng
    const userMsg: Message = { id: Date.now().toString(), text: inputText, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = inputText;
    setInputText('');
    setIsLoading(true);

    // Gọi API Gemini
    const botReply = await fetchGeminiResponse(currentInput);

    // Hiển thị câu trả lời của AI
    const botMsg: Message = { id: (Date.now() + 1).toString(), text: botReply, sender: 'ai' };
    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Trợ lý Sweetie AI 🤖</Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.msgBox, item.sender === 'user' ? styles.userMsg : styles.botMsg]}>
            <Text style={item.sender === 'user' ? styles.userText : styles.botText}>{item.text}</Text>
          </View>
        )}
        contentContainerStyle={{ padding: 15 }}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
      />

      {isLoading && <Text style={styles.loadingText}>Sweetie đang suy nghĩ... ✨</Text>}

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder="Nhập câu hỏi của bạn..."
            value={inputText}
            onChangeText={setInputText}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={handleSend} disabled={isLoading}>
            {isLoading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.sendText}>Gửi</Text>}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFF' },
  header: { padding: 15, backgroundColor: '#FFF', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#E3F2FD' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E88E5' },
  msgBox: { maxWidth: '85%', padding: 12, borderRadius: 18, marginBottom: 12 },
  userMsg: { alignSelf: 'flex-end', backgroundColor: '#1E88E5' },
  botMsg: { alignSelf: 'flex-start', backgroundColor: '#FFF', elevation: 1 },
  userText: { color: '#FFF', fontSize: 14 },
  botText: { color: '#333', fontSize: 14, lineHeight: 20 },
  loadingText: { alignSelf: 'center', color: '#90A4AE', fontSize: 12, marginBottom: 10 },
  inputArea: { flexDirection: 'row', padding: 12, backgroundColor: '#FFF', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#EEE' },
  input: { flex: 1, height: 44, backgroundColor: '#F0F2F5', borderRadius: 22, paddingHorizontal: 18, marginRight: 10 },
  sendBtn: { backgroundColor: '#1E88E5', width: 60, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  sendText: { color: '#FFF', fontWeight: 'bold' }
});