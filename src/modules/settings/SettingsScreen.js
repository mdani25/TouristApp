import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
} from 'react-native';
import { useSettingsStore } from '../../store/settingsStore';

const SettingsScreen = ({ navigation }) => {
  const { settings, updateSettings, loading } = useSettingsStore();
  
  const [notifications, setNotifications] = useState(settings?.notifications || true);
  const [darkMode, setDarkMode] = useState(settings?.darkMode || false);
  const [locationServices, setLocationServices] = useState(settings?.locationServices || true);
  const [offlineMode, setOfflineMode] = useState(settings?.offlineMode || false);
  const [budgetAlerts, setBudgetAlerts] = useState(settings?.budgetAlerts || true);

  useEffect(() => {
    if (settings) {
      setNotifications(settings.notifications);
      setDarkMode(settings.darkMode);
      setLocationServices(settings.locationServices);
      setOfflineMode(settings.offlineMode);
      setBudgetAlerts(settings.budgetAlerts);
    }
  }, [settings]);

  const handleSettingChange = async (key, value) => {
    try {
      await updateSettings({ [key]: value });
    } catch (error) {
      Alert.alert('Error', 'Failed to update setting');
    }
  };

  const settingsData = [
    {
      section: 'Notifications',
      items: [
        {
          title: 'Push Notifications',
          description: 'Receive notifications about trips and updates',
          value: notifications,
          onToggle: (value) => {
            setNotifications(value);
            handleSettingChange('notifications', value);
          }
        },
        {
          title: 'Budget Alerts',
          description: 'Get notified when approaching budget limits',
          value: budgetAlerts,
          onToggle: (value) => {
            setBudgetAlerts(value);
            handleSettingChange('budgetAlerts', value);
          }
        }
      ]
    },
    {
      section: 'App Preferences',
      items: [
        {
          title: 'Dark Mode',
          description: 'Use dark theme throughout the app',
          value: darkMode,
          onToggle: (value) => {
            setDarkMode(value);
            handleSettingChange('darkMode', value);
          }
        },
        {
          title: 'Location Services',
          description: 'Allow app to access your location',
          value: locationServices,
          onToggle: (value) => {
            setLocationServices(value);
            handleSettingChange('locationServices', value);
          }
        },
        {
          title: 'Offline Mode',
          description: 'Save data for offline access',
          value: offlineMode,
          onToggle: (value) => {
            setOfflineMode(value);
            handleSettingChange('offlineMode', value);
          }
        }
      ]
    }
  ];

  const renderSettingItem = (item) => (
    <View key={item.title} style={styles.settingItem}>
      <View style={styles.settingTextContainer}>
        <Text style={styles.settingTitle}>{item.title}</Text>
        <Text style={styles.settingDescription}>{item.description}</Text>
      </View>
      <Switch
        value={item.value}
        onValueChange={item.onToggle}
        trackColor={{ false: '#767577', true: '#007AFF' }}
        thumbColor={item.value ? '#fff' : '#f4f3f4'}
      />
    </View>
  );

  const menuItems = [
    { title: 'Account Settings', icon: '👤', action: () => navigation.navigate('AccountSettings') },
    { title: 'Privacy Policy', icon: '🔒', action: () => navigation.navigate('PrivacyPolicy') },
    { title: 'Terms of Service', icon: '📄', action: () => navigation.navigate('TermsOfService') },
    { title: 'Help & Support', icon: '❓', action: () => navigation.navigate('Support') },
    { title: 'About', icon: 'ℹ️', action: () => navigation.navigate('About') },
  ];

  return (
    <ScrollView style={styles.container}>
      {settingsData.map((section) => (
        <View key={section.section} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.section}</Text>
          {section.items.map(renderSettingItem)}
        </View>
      ))}
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>General</Text>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={item.action}
          >
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuTitle}>{item.title}</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <View style={styles.section}>
        <TouchableOpacity style={styles.clearCacheButton}>
          <Text style={styles.clearCacheText}>Clear Cache</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    padding: 20,
    paddingBottom: 10,
    backgroundColor: '#f8f9fa',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingTextContainer: {
    flex: 1,
    marginRight: 15,
  },
  settingTitle: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  settingDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  menuTitle: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  chevron: {
    fontSize: 18,
    color: '#ccc',
  },
  clearCacheButton: {
    margin: 20,
    padding: 15,
    backgroundColor: '#ff6b6b',
    borderRadius: 8,
    alignItems: 'center',
  },
  clearCacheText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SettingsScreen;
