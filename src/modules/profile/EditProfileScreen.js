import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { useProfileStore } from '../../store/profileStore';

const EditProfileScreen = ({ navigation }) => {
  const { profile, updateProfile, loading } = useProfileStore();
  
  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [location, setLocation] = useState(profile?.location || '');
  const [interests, setInterests] = useState(profile?.interests?.join(', ') || '');
  const [languages, setLanguages] = useState(profile?.languages?.join(', ') || '');

  const handleSaveProfile = async () => {
    try {
      const updatedProfile = {
        displayName,
        bio,
        location,
        interests: interests.split(',').map(i => i.trim()).filter(i => i),
        languages: languages.split(',').map(l => l.trim()).filter(l => l),
      };

      await updateProfile(updatedProfile);
      Alert.alert('Success', 'Profile updated successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ 
            uri: profile?.profileImage || 'https://via.placeholder.com/100'
          }}
          style={styles.profileImage}
        />
        <TouchableOpacity style={styles.changePhotoButton}>
          <Text style={styles.changePhotoText}>Change Photo</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.formContainer}>
        <Text style={styles.label}>Display Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your display name"
          value={displayName}
          onChangeText={setDisplayName}
        />
        
        <Text style={styles.label}>Bio</Text>
        <TextInput
          style={[styles.input, styles.bioInput]}
          placeholder="Tell us about yourself"
          value={bio}
          onChangeText={setBio}
          multiline
          numberOfLines={4}
        />
        
        <Text style={styles.label}>Location</Text>
        <TextInput
          style={styles.input}
          placeholder="Where are you based?"
          value={location}
          onChangeText={setLocation}
        />
        
        <Text style={styles.label}>Interests</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., hiking, photography, food (comma separated)"
          value={interests}
          onChangeText={setInterests}
        />
        
        <Text style={styles.label}>Languages</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., English, Spanish, French (comma separated)"
          value={languages}
          onChangeText={setLanguages}
        />
        
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSaveProfile}
          disabled={loading}
        >
          <Text style={styles.saveButtonText}>
            {loading ? 'Saving...' : 'Save Changes'}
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
  header: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#f8f9fa',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  changePhotoButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  changePhotoText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  formContainer: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  bioInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 30,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default EditProfileScreen;
