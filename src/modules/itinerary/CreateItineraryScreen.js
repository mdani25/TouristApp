import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useItineraryStore } from '../../store/itineraryStore';

const CreateItineraryScreen = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('');
  const [budget, setBudget] = useState('');
  const [notes, setNotes] = useState('');
  const { createItinerary, loading } = useItineraryStore();

  const handleCreateItinerary = async () => {
    if (!title || !destination || !duration || !budget) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (isNaN(duration) || isNaN(budget)) {
      Alert.alert('Error', 'Duration and budget must be numbers');
      return;
    }

    try {
      const itineraryData = {
        title,
        destination,
        duration: parseInt(duration),
        budget: parseFloat(budget),
        notes,
        createdAt: new Date().toISOString(),
      };

      await createItinerary(itineraryData);
      Alert.alert('Success', 'Itinerary created successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to create itinerary. Please try again.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Create New Itinerary</Text>
        
        <Text style={styles.label}>Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter itinerary title"
          value={title}
          onChangeText={setTitle}
        />
        
        <Text style={styles.label}>Destination *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter destination"
          value={destination}
          onChangeText={setDestination}
        />
        
        <Text style={styles.label}>Duration (days) *</Text>
        <TextInput
          style={styles.input}
          placeholder="Number of days"
          value={duration}
          onChangeText={setDuration}
          keyboardType="numeric"
        />
        
        <Text style={styles.label}>Budget ($) *</Text>
        <TextInput
          style={styles.input}
          placeholder="Total budget"
          value={budget}
          onChangeText={setBudget}
          keyboardType="numeric"
        />
        
        <Text style={styles.label}>Notes</Text>
        <TextInput
          style={[styles.input, styles.notesInput]}
          placeholder="Additional notes or preferences"
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
        />
        
        <TouchableOpacity
          style={styles.button}
          onPress={handleCreateItinerary}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Creating...' : 'Create Itinerary'}
          </Text>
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
  formContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    marginBottom: 20,
    borderRadius: 8,
    fontSize: 16,
  },
  notesInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default CreateItineraryScreen;
