import axios from 'axios';
import { ENV } from '../config/env';
import { AssistantMessage } from '../types/assistantMessage';

const apiClient = axios.create({
  baseURL: ENV.API_BASE_URL,
});

export const sendChatMessage = async (messages: AssistantMessage[]) => {
  const { data } = await apiClient.post('/chat', {
    system: 'You are a helpful shopping assistant.',
    messages,
    max_tokens: 800,
  });
  
  // The backend returns { content: [{ text: "..." }] }
  if (data?.content?.[0]?.text) {
    return data.content[0].text;
  }
  return "I'm sorry, I couldn't understand that.";
};
