import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Image,
} from 'react-native';
import { useBuddiesStore } from '../../store/buddiesStore';

const BuddiesListScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const { buddies, loading, fetchBuddies, sendBuddyRequest } = useBuddiesStore();

  useEffect(() => {
    fetchBuddies();
  }, []);

  const filteredBuddies = buddies.filter(buddy =>
    buddy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    buddy.destination.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendRequest = async (buddyId) => {
    try {
      await sendBuddyRequest(buddyId);
    } catch (error) {
      console.error('Failed to send buddy request:', error);
    }
  };

  const renderBuddy = ({ item }) => (
    <TouchableOpacity
      style={styles.buddyCard}
      onPress={() => navigation.navigate('BuddyProfile', { id: item.id })}
    >
      <Image
        source={{ uri: item.profileImage || 'https://via.placeholder.com/60' }}
        style={styles.profileImage}
      />
      
      <View style={styles.buddyInfo}>
        <Text style={styles.buddyName}>{item.name}</Text>
        <Text style={styles.destination}>📍 {item.destination}</Text>
        <Text style={styles.travelDates}>
          {new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate).toLocaleDateString()}
        </Text>
        <Text style={styles.interests}>{item.interests.join(', ')}</Text>
      </View>
      
      <TouchableOpacity
        style={styles.connectButton}
        onPress={() => handleSendRequest(item.id)}
      >
        <Text style={styles.connectButtonText}>Connect</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search by name or destination..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      
      <FlatList
        data={filteredBuddies}
        renderItem={renderBuddy}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.buddiesList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchInput: {
    margin: 15,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  buddiesList: {
    padding: 15,
  },
  buddyCard: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  buddyInfo: {
    flex: 1,
  },
  buddyName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  destination: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  travelDates: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  interests: {
    fontSize: 12,
    color: '#007AFF',
    fontStyle: 'italic',
  },
  connectButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  connectButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default BuddiesListScreen;
