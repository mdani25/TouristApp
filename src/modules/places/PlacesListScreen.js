import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from 'react-native';
import { usePlacesStore } from '../../store/placesStore';

const PlacesListScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { places, loading, fetchPlaces, toggleBookmark } = usePlacesStore();

  const categories = ['all', 'restaurant', 'hotel', 'attraction', 'shopping', 'entertainment'];

  useEffect(() => {
    fetchPlaces();
  }, []);

  const filteredPlaces = places.filter(place => {
    const matchesSearch = place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         place.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || place.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleBookmark = async (placeId) => {
    try {
      await toggleBookmark(placeId);
    } catch (error) {
      Alert.alert('Error', 'Failed to update bookmark');
    }
  };

  const renderPlace = ({ item }) => (
    <TouchableOpacity
      style={styles.placeCard}
      onPress={() => navigation.navigate('PlaceDetails', { id: item.id })}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.placeName}>{item.name}</Text>
        <TouchableOpacity
          onPress={() => handleBookmark(item.id)}
          style={styles.bookmarkButton}
        >
          <Text style={[styles.bookmarkIcon, item.isBookmarked && styles.bookmarked]}>
            {item.isBookmarked ? '★' : '☆'}
          </Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.placeCategory}>{item.category}</Text>
      <Text style={styles.placeDescription} numberOfLines={2}>
        {item.description}
      </Text>
      
      <View style={styles.placeInfo}>
        <Text style={styles.rating}>⭐ {item.rating}</Text>
        <Text style={styles.distance}>{item.distance}km away</Text>
      </View>
      
      {item.priceRange && (
        <Text style={styles.priceRange}>{item.priceRange}</Text>
      )}
    </TouchableOpacity>
  );

  const renderCategoryButton = (category) => (
    <TouchableOpacity
      key={category}
      style={[
        styles.categoryButton,
        selectedCategory === category && styles.activeCategoryButton
      ]}
      onPress={() => setSelectedCategory(category)}
    >
      <Text style={[
        styles.categoryButtonText,
        selectedCategory === category && styles.activeCategoryButtonText
      ]}>
        {category.charAt(0).toUpperCase() + category.slice(1)}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search places..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      
      <View style={styles.categoriesContainer}>
        <FlatList
          horizontal
          data={categories}
          renderItem={({ item }) => renderCategoryButton(item)}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>
      
      <FlatList
        data={filteredPlaces}
        renderItem={renderPlace}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.placesList}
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
  categoriesContainer: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    marginBottom: 10,
  },
  categoriesList: {
    paddingHorizontal: 15,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  activeCategoryButton: {
    backgroundColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeCategoryButtonText: {
    color: '#fff',
  },
  placesList: {
    padding: 15,
  },
  placeCard: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  placeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  bookmarkButton: {
    padding: 5,
  },
  bookmarkIcon: {
    fontSize: 20,
    color: '#ccc',
  },
  bookmarked: {
    color: '#FFD700',
  },
  placeCategory: {
    fontSize: 14,
    color: '#666',
    textTransform: 'capitalize',
    marginBottom: 5,
  },
  placeDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 10,
  },
  placeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  rating: {
    fontSize: 14,
    color: '#333',
  },
  distance: {
    fontSize: 14,
    color: '#666',
  },
  priceRange: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
});

export default PlacesListScreen;
