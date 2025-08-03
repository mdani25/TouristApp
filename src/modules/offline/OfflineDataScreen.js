import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Switch,
} from 'react-native';
import { useOfflineStore } from '../../store/offlineStore';

const OfflineDataScreen = () => {
  const {
    offlineData,
    isOfflineMode,
    loading,
    fetchOfflineData,
    syncData,
    toggleOfflineMode,
    clearOfflineData
  } = useOfflineStore();

  useEffect(() => {
    fetchOfflineData();
  }, []);

  const handleSync = async () => {
    try {
      await syncData();
      Alert.alert('Success', 'Data synced successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to sync data');
    }
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear Offline Data',
      'This will remove all saved offline data. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearOfflineData();
              Alert.alert('Success', 'Offline data cleared');
            } catch (error) {
              Alert.alert('Error', 'Failed to clear data');
            }
          }
        },
      ]
    );
  };

  const getDataIcon = (type) => {
    switch (type) {
      case 'itinerary': return '🗓️';
      case 'expense': return '💰';
      case 'place': return '📍';
      case 'map': return '🗺️';
      default: return '📄';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const renderOfflineItem = ({ item }) => (
    <View style={styles.dataItem}>
      <View style={styles.dataHeader}>
        <Text style={styles.dataIcon}>{getDataIcon(item.type)}</Text>
        <View style={styles.dataInfo}>
          <Text style={styles.dataTitle}>{item.title}</Text>
          <Text style={styles.dataType}>{item.type}</Text>
        </View>
      </View>
      <View style={styles.dataDetails}>
        <Text style={styles.dataSize}>{formatFileSize(item.size)}</Text>
        <Text style={styles.dataSyncTime}>
          Last sync: {new Date(item.lastSync).toLocaleDateString()}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Offline Data</Text>
        <View style={styles.offlineModeContainer}>
          <Text style={styles.offlineModeLabel}>Offline Mode</Text>
          <Switch
            value={isOfflineMode}
            onValueChange={toggleOfflineMode}
            trackColor={{ false: '#767577', true: '#007AFF' }}
            thumbColor={isOfflineMode ? '#fff' : '#f4f3f4'}
          />
        </View>
      </View>
      
      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>Storage Status</Text>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Total Items:</Text>
          <Text style={styles.statusValue}>{offlineData.length}</Text>
        </View>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Total Size:</Text>
          <Text style={styles.statusValue}>
            {formatFileSize(offlineData.reduce((total, item) => total + item.size, 0))}
          </Text>
        </View>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Last Sync:</Text>
          <Text style={styles.statusValue}>
            {offlineData.length > 0 
              ? new Date(Math.max(...offlineData.map(item => new Date(item.lastSync)))).toLocaleDateString()
              : 'Never'
            }
          </Text>
        </View>
      </View>
      
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.syncButton}
          onPress={handleSync}
          disabled={loading}
        >
          <Text style={styles.syncButtonText}>
            {loading ? 'Syncing...' : 'Sync Now'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.clearButton}
          onPress={handleClearData}
        >
          <Text style={styles.clearButtonText}>Clear All Data</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.sectionTitle}>Saved Data</Text>
      
      {offlineData.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📱</Text>
          <Text style={styles.emptyTitle}>No Offline Data</Text>
          <Text style={styles.emptyMessage}>
            Enable offline mode to start saving data for offline access.
          </Text>
        </View>
      ) : (
        <FlatList
          data={offlineData}
          renderItem={renderOfflineItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.dataList}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  offlineModeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  offlineModeLabel: {
    fontSize: 16,
    color: '#333',
  },
  statusCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusLabel: {
    fontSize: 16,
    color: '#666',
  },
  statusValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    gap: 10,
    marginBottom: 15,
  },
  syncButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  syncButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#ff6b6b',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  dataList: {
    padding: 15,
  },
  dataItem: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dataHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  dataIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  dataInfo: {
    flex: 1,
  },
  dataTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  dataType: {
    fontSize: 14,
    color: '#666',
    textTransform: 'capitalize',
  },
  dataDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dataSize: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  dataSyncTime: {
    fontSize: 12,
    color: '#999',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  emptyMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default OfflineDataScreen;
