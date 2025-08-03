import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  Linking,
} from 'react-native';
import { usePlacesStore } from '../../store/placesStore';

const PlaceDetailsScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [place, setPlace] = useState(null);
  const { getPlaceById, toggleBookmark } = usePlacesStore();

  useEffect(() => {
    loadPlace();
  }, [id]);

  const loadPlace = async () => {
    try {
      const placeData = await getPlaceById(id);
      setPlace(placeData);
    } catch (error) {
      Alert.alert('Error', 'Failed to load place details');
      navigation.goBack();
    }
  };

  const handleBookmark = async () => {
    try {
      await toggleBookmark(id);
      setPlace(prev => ({ ...prev, isBookmarked: !prev.isBookmarked }));
    } catch (error) {
      Alert.alert('Error', 'Failed to update bookmark');
    }
  };

  const handleGetDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${place.latitude},${place.longitude}`;
    Linking.openURL(url);
  };

  const handleCall = () => {
    if (place.phone) {
      Linking.openURL(`tel:${place.phone}`);
    }
  };

  const handleWebsite = () => {
    if (place.website) {
      Linking.openURL(place.website);
    }
  };

  if (!place) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {place.image && (
        <Image source={{ uri: place.image }} style={styles.image} />
      )}
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{place.name}</Text>
          <TouchableOpacity onPress={handleBookmark} style={styles.bookmarkButton}>
            <Text style={[styles.bookmarkIcon, place.isBookmarked && styles.bookmarked]}>
              {place.isBookmarked ? '★' : '☆'}
            </Text>
          </TouchableOpacity>
        </View>
        
        <Text style={styles.category}>{place.category}</Text>
        
        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>⭐ {place.rating}</Text>
          <Text style={styles.distance}>{place.distance}km away</Text>
        </View>
        
        {place.priceRange && (
          <Text style={styles.priceRange}>{place.priceRange}</Text>
        )}
        
        <Text style={styles.description}>{place.description}</Text>
        
        {place.address && (
          <View style={styles.infoSection}>
            <Text style={styles.infoLabel}>Address:</Text>
            <Text style={styles.infoText}>{place.address}</Text>
          </View>
        )}
        
        {place.openingHours && (
          <View style={styles.infoSection}>
            <Text style={styles.infoLabel}>Opening Hours:</Text>
            <Text style={styles.infoText}>{place.openingHours}</Text>
          </View>
        )}
        
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleGetDirections}
          >
            <Text style={styles.actionButtonText}>🗺️ Directions</Text>
          </TouchableOpacity>
          
          {place.phone && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleCall}
            >
              <Text style={styles.actionButtonText}>📞 Call</Text>
            </TouchableOpacity>
          )}
          
          {place.website && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleWebsite}
            >
              <Text style={styles.actionButtonText}>🌐 Website</Text>
            </TouchableOpacity>
          )}
        </View>
        
        <TouchableOpacity
          style={styles.addToItineraryButton}
          onPress={() => navigation.navigate('AddToItinerary', { placeId: id })}
        >
          <Text style={styles.addToItineraryText}>Add to Itinerary</Text>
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
  image: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  bookmarkButton: {
    padding: 5,
  },
  bookmarkIcon: {
    fontSize: 24,
    color: '#ccc',
  },
  bookmarked: {
    color: '#FFD700',
  },
  category: {
    fontSize: 16,
    color: '#666',
    textTransform: 'capitalize',
    marginBottom: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  rating: {
    fontSize: 16,
    color: '#333',
  },
  distance: {
    fontSize: 16,
    color: '#666',
  },
  priceRange: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginBottom: 20,
  },
  infoSection: {
    marginBottom: 15,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  infoText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  actionButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 10,
    marginBottom: 10,
  },
  actionButtonText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  addToItineraryButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  addToItineraryText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default PlaceDetailsScreen;
