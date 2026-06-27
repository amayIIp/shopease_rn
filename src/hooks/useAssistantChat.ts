import { useMutation } from '@tanstack/react-query';
import { sendChatMessage } from '../api/assistantApi';
import { AssistantMessage } from '../types/assistantMessage';

export const useAssistantChat = () => {
  return useMutation({
    mutationFn: (messages: AssistantMessage[]) => sendChatMessage(messages),
  });
};
