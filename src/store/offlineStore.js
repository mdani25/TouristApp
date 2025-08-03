import { create } from 'zustand';
import { OfflineStorageService } from '../services/OfflineStorageService';

export const useOfflineStore = create((set, get) => ({
  offlineData: [],
  isOfflineMode: false,
  loading: false,
  syncStatus: 'idle', // idle, syncing, success, error

  // Initialize offline storage
  initializeOfflineStorage: async () => {
    try {
      await OfflineStorageService.initializeDatabase();
    } catch (error) {
      console.error('Failed to initialize offline storage:', error);
    }
  },

  // Fetch offline data
  fetchOfflineData: async () => {
    set({ loading: true });
    try {
      const data = await OfflineStorageService.getAllOfflineData();
      set({ offlineData: data, loading: false });
    } catch (error) {
      console.error('Failed to fetch offline data:', error);
      set({ loading: false });
    }
  },

  // Toggle offline mode
  toggleOfflineMode: async () => {
    const { isOfflineMode } = get();
    const newMode = !isOfflineMode;
    
    set({ isOfflineMode: newMode });
    
    if (newMode) {
      // Enable offline mode - start caching data
      await get().cacheEssentialData();
    }
  },

  // Cache essential data for offline use
  cacheEssentialData: async () => {
    set({ loading: true, syncStatus: 'syncing' });
    try {
      // Cache current itineraries
      const itineraries = []; // Get from itineraryStore
      await OfflineStorageService.saveItineraries(itineraries);
      
      // Cache expenses
      const expenses = []; // Get from expenseStore
      await OfflineStorageService.saveExpenses(expenses);
      
      // Cache bookmarked places
      const places = []; // Get from placesStore
      await OfflineStorageService.savePlaces(places);
      
      // Refresh offline data list
      await get().fetchOfflineData();
      
      set({ loading: false, syncStatus: 'success' });
    } catch (error) {
      console.error('Failed to cache data:', error);
      set({ loading: false, syncStatus: 'error' });
    }
  },

  // Sync offline data with server
  syncData: async () => {
    set({ loading: true, syncStatus: 'syncing' });
    try {
      // Get offline data that needs to be synced
      const pendingSyncData = await OfflineStorageService.getPendingSyncData();
      
      // Upload to server (mock implementation)
      for (const item of pendingSyncData) {
        // await uploadToServer(item);
        await OfflineStorageService.markAsSynced(item.id);
      }
      
      // Download latest data from server
      // const latestData = await downloadFromServer();
      // await OfflineStorageService.updateLocalData(latestData);
      
      await get().fetchOfflineData();
      set({ loading: false, syncStatus: 'success' });
    } catch (error) {
      console.error('Failed to sync data:', error);
      set({ loading: false, syncStatus: 'error' });
    }
  },

  // Clear all offline data
  clearOfflineData: async () => {
    set({ loading: true });
    try {
      await OfflineStorageService.clearAllData();
      set({ offlineData: [], loading: false });
    } catch (error) {
      console.error('Failed to clear offline data:', error);
      set({ loading: false });
    }
  },

  // Save item for offline access
  saveForOffline: async (type, data) => {
    try {
      let savedItem;
      switch (type) {
        case 'itinerary':
          savedItem = await OfflineStorageService.saveItinerary(data);
          break;
        case 'expense':
          savedItem = await OfflineStorageService.saveExpense(data);
          break;
        case 'place':
          savedItem = await OfflineStorageService.savePlace(data);
          break;
        default:
          throw new Error('Unknown data type');
      }
      
      await get().fetchOfflineData();
      return savedItem;
    } catch (error) {
      console.error('Failed to save for offline:', error);
      throw error;
    }
  },

  // Remove item from offline storage
  removeFromOffline: async (type, id) => {
    try {
      await OfflineStorageService.removeItem(type, id);
      await get().fetchOfflineData();
    } catch (error) {
      console.error('Failed to remove from offline:', error);
      throw error;
    }
  },

  // Get offline storage statistics
  getStorageStats: async () => {
    try {
      return await OfflineStorageService.getStorageStats();
    } catch (error) {
      console.error('Failed to get storage stats:', error);
      return {
        totalItems: 0,
        totalSize: 0,
        lastSync: null,
      };
    }
  },

  // Check if item is available offline
  isAvailableOffline: (type, id) => {
    const { offlineData } = get();
    return offlineData.some(item => item.type === type && item.id === id);
  },
}));
