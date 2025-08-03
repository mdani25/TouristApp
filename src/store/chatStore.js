import { create } from 'zustand';

export const useChatStore = create((set, get) => ({
  messages: [],
  conversations: [],
  loading: false,

  // Fetch messages for a specific buddy
  fetchMessages: async (buddyId) => {
    set({ loading: true });
    try {
      // Mock API call - replace with Firebase Firestore
      const mockMessages = [
        {
          id: '1',
          text: 'Hey! I saw you\'re going to Paris too. When are you planning to visit the Louvre?',
          senderId: buddyId,
          receiverId: 'currentUser',
          timestamp: '2024-08-01T10:30:00Z',
          isOwn: false,
        },
        {
          id: '2',
          text: 'Hi! I was thinking of going on Wednesday morning. Would you like to join?',
          senderId: 'currentUser',
          receiverId: buddyId,
          timestamp: '2024-08-01T11:15:00Z',
          isOwn: true,
        },
        {
          id: '3',
          text: 'That sounds perfect! I\'ll meet you at the entrance at 10 AM?',
          senderId: buddyId,
          receiverId: 'currentUser',
          timestamp: '2024-08-01T11:45:00Z',
          isOwn: false,
        },
      ];
      
      set({ messages: mockMessages, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Send a new message
  sendMessage: async (buddyId, messageText) => {
    set({ loading: true });
    try {
      const { messages } = get();
      const newMessage = {
        id: Date.now().toString(),
        text: messageText,
        senderId: 'currentUser',
        receiverId: buddyId,
        timestamp: new Date().toISOString(),
        isOwn: true,
      };
      
      set({ 
        messages: [newMessage, ...messages], 
        loading: false 
      });
      
      return newMessage;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Fetch all conversations
  fetchConversations: async () => {
    set({ loading: true });
    try {
      // Mock API call
      const mockConversations = [
        {
          id: '1',
          buddyId: '1',
          buddyName: 'Sarah Johnson',
          buddyImage: 'https://example.com/sarah.jpg',
          lastMessage: 'That sounds perfect! I\'ll meet you at the entrance at 10 AM?',
          lastMessageTime: '2024-08-01T11:45:00Z',
          unreadCount: 0,
        },
        {
          id: '2',
          buddyId: '2',
          buddyName: 'Mike Chen',
          buddyImage: 'https://example.com/mike.jpg',
          lastMessage: 'Thanks for the recommendations!',
          lastMessageTime: '2024-07-30T15:20:00Z',
          unreadCount: 2,
        },
      ];
      
      set({ conversations: mockConversations, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Mark conversation as read
  markAsRead: async (conversationId) => {
    const { conversations } = get();
    const updatedConversations = conversations.map(conv =>
      conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv
    );
    
    set({ conversations: updatedConversations });
  },

  // Clear messages
  clearMessages: () => {
    set({ messages: [] });
  },
}));
