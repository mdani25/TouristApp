import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useSettingsStore = create((set, get) => ({
  settings: {
    notifications: true,
    darkMode: false,
    locationServices: true,
    offlineMode: false,
    budgetAlerts: true,
    language: 'en',
    currency: 'USD',
    units: 'metric', // metric or imperial
  },
  loading: false,

  // Load settings from AsyncStorage
  loadSettings: async () => {
    set({ loading: true });
    try {
      const savedSettings = await AsyncStorage.getItem('app_settings');
      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings);
        set({ settings: parsedSettings, loading: false });
      } else {
        set({ loading: false });
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
      set({ loading: false });
    }
  },

  // Update settings
  updateSettings: async (newSettings) => {
    set({ loading: true });
    try {
      const { settings } = get();
      const updatedSettings = { ...settings, ...newSettings };
      
      // Save to AsyncStorage
      await AsyncStorage.setItem('app_settings', JSON.stringify(updatedSettings));
      
      set({ settings: updatedSettings, loading: false });
    } catch (error) {
      console.error('Failed to update settings:', error);
      set({ loading: false });
      throw error;
    }
  },

  // Reset settings to default
  resetSettings: async () => {
    set({ loading: true });
    try {
      const defaultSettings = {
        notifications: true,
        darkMode: false,
        locationServices: true,
        offlineMode: false,
        budgetAlerts: true,
        language: 'en',
        currency: 'USD',
        units: 'metric',
      };
      
      await AsyncStorage.setItem('app_settings', JSON.stringify(defaultSettings));
      set({ settings: defaultSettings, loading: false });
    } catch (error) {
      console.error('Failed to reset settings:', error);
      set({ loading: false });
      throw error;
    }
  },

  // Clear all app data
  clearAppData: async () => {
    try {
      await AsyncStorage.clear();
      // Reset to default settings
      const defaultSettings = {
        notifications: true,
        darkMode: false,
        locationServices: true,
        offlineMode: false,
        budgetAlerts: true,
        language: 'en',
        currency: 'USD',
        units: 'metric',
      };
      set({ settings: defaultSettings });
    } catch (error) {
      console.error('Failed to clear app data:', error);
      throw error;
    }
  },

  // Get specific setting
  getSetting: (key) => {
    const { settings } = get();
    return settings[key];
  },

  // Update single setting
  updateSetting: async (key, value) => {
    const { updateSettings } = get();
    await updateSettings({ [key]: value });
  },
}));
