import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useAIPresenceStore } from '../store/useAIPresenceStore';

export default function AIBubble() {
  const { bubbleMessage, bubbleVisible, bubbleIsTyping } = useAIPresenceStore();

  if (!bubbleVisible) return null;

  return (
    <View style={styles.container}>
      <View style={styles.bubble}>
        {bubbleIsTyping ? (
          <Text style={styles.typingText}>✦ Thinking...</Text>
        ) : (
          <Text style={styles.text}>{bubbleMessage}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 90,
    right: 16,
    zIndex: 999,
  },
  bubble: {
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  text: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  typingText: {
    color: '#aaa',
    fontSize: 14,
    fontStyle: 'italic',
  }
});
