import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import { useBuddiesStore } from '../../store/buddiesStore';

const BuddyProfileScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [buddy, setBuddy] = useState(null);
  const { getBuddyById, sendBuddyRequest, sendMessage } = useBuddiesStore();

  useEffect(() => {
    loadBuddy();
  }, [id]);

  const loadBuddy = async () => {
    try {
      const buddyData = await getBuddyById(id);
      setBuddy(buddyData);
    } catch (error) {
      Alert.alert('Error', 'Failed to load buddy profile');
      navigation.goBack();
    }
  };

  const handleSendRequest = async () => {
    try {
      await sendBuddyRequest(id);
      Alert.alert('Success', 'Buddy request sent!');
    } catch (error) {
      Alert.alert('Error', 'Failed to send request');
    }
  };

  const handleSendMessage = () => {
    navigation.navigate('Chat', { buddyId: id, buddyName: buddy.name });
  };

  if (!buddy) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: buddy.profileImage || 'https://via.placeholder.com/120' }}
          style={styles.profileImage}
        />
        <Text style={styles.name}>{buddy.name}</Text>
        <Text style={styles.age}>{buddy.age} years old</Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Travel Plans</Text>
        <View style={styles.travelInfo}>
          <Text style={styles.destination}>📍 {buddy.destination}</Text>
          <Text style={styles.dates}>
            📅 {new Date(buddy.startDate).toLocaleDateString()} - {new Date(buddy.endDate).toLocaleDateString()}
          </Text>
          <Text style={styles.budget}>💰 Budget: {buddy.budget}</Text>
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.bio}>{buddy.bio}</Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Interests</Text>
        <View style={styles.interestsContainer}>
          {buddy.interests.map((interest, index) => (
            <View key={index} style={styles.interestTag}>
              <Text style={styles.interestText}>{interest}</Text>
            </View>
          ))}
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Languages</Text>
        <Text style={styles.languages}>{buddy.languages.join(', ')}</Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Travel Style</Text>
        <Text style={styles.travelStyle}>{buddy.travelStyle}</Text>
      </View>
      
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.requestButton}
          onPress={handleSendRequest}
        >
          <Text style={styles.buttonText}>Send Buddy Request</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.messageButton}
          onPress={handleSendMessage}
        >
          <Text style={styles.buttonText}>Send Message</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#f8f9fa',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  age: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  travelInfo: {
    marginBottom: 10,
  },
  destination: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  dates: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  budget: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  bio: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  interestTag: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 8,
  },
  interestText: {
    fontSize: 14,
    color: '#1976d2',
  },
  languages: {
    fontSize: 16,
    color: '#333',
  },
  travelStyle: {
    fontSize: 16,
    color: '#333',
  },
  actionButtons: {
    padding: 20,
    gap: 15,
  },
  requestButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  messageButton: {
    backgroundColor: '#28a745',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BuddyProfileScreen;
