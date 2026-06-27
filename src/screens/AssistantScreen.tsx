import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { useAssistantChat } from '../hooks/useAssistantChat';
import { AssistantMessage } from '../types/assistantMessage';
import { useAIPresenceStore } from '../store/useAIPresenceStore';
import { useProduct } from '../hooks/useProducts';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';

export default function AssistantScreen() {
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [input, setInput] = useState('');
  const chatMutation = useAssistantChat();
  const flatListRef = useRef<FlatList>(null);
  const { activeContext, activeProductId } = useAIPresenceStore();
  const { data: productContext } = useProduct(activeProductId || 0);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: AssistantMessage = {
      id: uuidv4(),
      role: 'user',
      content: input.trim(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');

    let system = 'You are a helpful shopping assistant. Be concise. Under 20 words.';
    if (activeProductId && productContext) {
      system += ` The user is currently viewing: ${productContext.name} (Price: $${productContext.price}, Category: ${productContext.category}).`;
    }

    chatMutation.mutate({ messages: newMessages, system }, {
      onSuccess: (responseContent) => {
        const assistantMessage: AssistantMessage = {
          id: uuidv4(),
          role: 'assistant',
          content: responseContent,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      },
    });
  };

  const renderMessage = ({ item }: { item: AssistantMessage }) => {
    const isUser = item.role === 'user';
    return (
      <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.assistantBubble]}>
        <Text style={[styles.messageText, isUser ? styles.userText : styles.assistantText]}>{item.content}</Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>AI Assistant</Text>
      
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.chatContainer}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
      />

      {chatMutation.isPending && (
        <View style={styles.typingIndicator}>
          <ActivityIndicator size="small" />
          <Text style={styles.typingText}>Assistant is typing...</Text>
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ask me anything..."
          value={input}
          onChangeText={setInput}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={handleSend} disabled={chatMutation.isPending}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 32, fontWeight: 'bold', margin: 16, marginTop: 48 },
  chatContainer: { padding: 16, flexGrow: 1 },
  messageBubble: { maxWidth: '80%', padding: 12, borderRadius: 12, marginBottom: 12 },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#000' },
  assistantBubble: { alignSelf: 'flex-start', backgroundColor: '#f0f0f0' },
  messageText: { fontSize: 16 },
  userText: { color: '#fff' },
  assistantText: { color: '#000' },
  typingIndicator: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  typingText: { marginLeft: 8, color: '#666' },
  inputContainer: { flexDirection: 'row', padding: 16, borderTopWidth: 1, borderColor: '#eee', alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 24, fontSize: 16, paddingHorizontal: 16 },
  sendBtn: { marginLeft: 12, backgroundColor: '#000', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 24 },
  sendText: { color: '#fff', fontWeight: 'bold' }
});
