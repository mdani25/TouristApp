import { create } from 'zustand';

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  loading: false,
  unreadCount: 0,

  // Fetch all notifications
  fetchNotifications: async () => {
    set({ loading: true });
    try {
      // Mock API call - replace with Firebase Cloud Messaging
      const mockNotifications = [
        {
          id: '1',
          type: 'trip',
          title: 'Trip Reminder',
          message: 'Your trip to Paris starts in 3 days! Don\'t forget to pack your essentials.',
          timestamp: '2024-08-01T09:00:00Z',
          isRead: false,
        },
        {
          id: '2',
          type: 'expense',
          title: 'Budget Alert',
          message: 'You\'ve spent 80% of your Paris trip budget. Consider reviewing your expenses.',
          timestamp: '2024-07-30T14:30:00Z',
          isRead: false,
        },
        {
          id: '3',
          type: 'buddy',
          title: 'New Buddy Request',
          message: 'Sarah Johnson wants to connect for your Paris trip.',
          timestamp: '2024-07-29T16:45:00Z',
          isRead: true,
        },
        {
          id: '4',
          type: 'place',
          title: 'New Place Recommendation',
          message: 'Based on your interests, we found 5 new places you might like in Paris.',
          timestamp: '2024-07-28T11:20:00Z',
          isRead: true,
        },
      ];
      
      const unreadCount = mockNotifications.filter(n => !n.isRead).length;
      
      set({ 
        notifications: mockNotifications, 
        unreadCount,
        loading: false 
      });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Mark notification as read
  markAsRead: async (notificationId) => {
    const { notifications } = get();
    const updatedNotifications = notifications.map(notification =>
      notification.id === notificationId 
        ? { ...notification, isRead: true }
        : notification
    );
    
    const unreadCount = updatedNotifications.filter(n => !n.isRead).length;
    
    set({ 
      notifications: updatedNotifications,
      unreadCount
    });
  },

  // Mark all notifications as read
  markAllAsRead: async () => {
    const { notifications } = get();
    const updatedNotifications = notifications.map(notification => ({
      ...notification,
      isRead: true
    }));
    
    set({ 
      notifications: updatedNotifications,
      unreadCount: 0
    });
  },

  // Clear all notifications
  clearAllNotifications: async () => {
    set({ 
      notifications: [],
      unreadCount: 0
    });
  },

  // Add new notification
  addNotification: (notification) => {
    const { notifications } = get();
    const newNotification = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      isRead: false,
      ...notification,
    };
    
    const updatedNotifications = [newNotification, ...notifications];
    const unreadCount = updatedNotifications.filter(n => !n.isRead).length;
    
    set({ 
      notifications: updatedNotifications,
      unreadCount
    });
  },

  // Delete notification
  deleteNotification: async (notificationId) => {
    const { notifications } = get();
    const filteredNotifications = notifications.filter(n => n.id !== notificationId);
    const unreadCount = filteredNotifications.filter(n => !n.isRead).length;
    
    set({ 
      notifications: filteredNotifications,
      unreadCount
    });
  },

  // Get notifications by type
  getNotificationsByType: (type) => {
    const { notifications } = get();
    return notifications.filter(notification => notification.type === type);
  },

  // Schedule notification (mock implementation)
  scheduleNotification: async (notification, scheduleTime) => {
    // In a real app, you would use react-native-push-notification or similar
    console.log('Notification scheduled for:', scheduleTime, notification);
    
    // For demo purposes, add it immediately
    const { addNotification } = get();
    addNotification(notification);
  },
}));
