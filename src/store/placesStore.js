import { create } from 'zustand';

export const usePlacesStore = create((set, get) => ({
  places: [],
  bookmarkedPlaces: [],
  loading: false,

  // Fetch all places
  fetchPlaces: async () => {
    set({ loading: true });
    try {
      // Mock API call - replace with actual Google Places API
      const mockPlaces = [
        {
          id: '1',
          name: 'Eiffel Tower',
          category: 'attraction',
          description: 'Iconic iron lattice tower on the Champ de Mars in Paris',
          latitude: 48.8584,
          longitude: 2.2945,
          rating: 4.6,
          distance: 2.1,
          priceRange: '€€€',
          address: 'Champ de Mars, 5 Avenue Anatole France, 75007 Paris, France',
          phone: '+33 892 70 12 39',
          website: 'https://www.toureiffel.paris',
          openingHours: '9:30 AM - 11:45 PM',
          image: 'https://example.com/eiffel-tower.jpg',
          isBookmarked: false,
        },
        {
          id: '2',
          name: 'Le Comptoir du Relais',
          category: 'restaurant',
          description: 'Traditional French bistro with excellent cuisine',
          latitude: 48.8534,
          longitude: 2.3388,
          rating: 4.4,
          distance: 1.5,
          priceRange: '€€',
          address: '9 Carrefour de l\'Odéon, 75006 Paris, France',
          phone: '+33 1 44 27 07 97',
          openingHours: '12:00 PM - 2:00 PM, 7:00 PM - 11:00 PM',
          image: 'https://example.com/restaurant.jpg',
          isBookmarked: true,
        },
      ];
      
      set({ places: mockPlaces, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Fetch nearby places
  fetchNearbyPlaces: async (latitude, longitude, radius = 5000) => {
    set({ loading: true });
    try {
      // Mock implementation - replace with Google Places API
      const { places } = get();
      const nearbyPlaces = places.filter(place => {
        const distance = calculateDistance(latitude, longitude, place.latitude, place.longitude);
        return distance <= radius / 1000; // Convert meters to kilometers
      });
      
      set({ places: nearbyPlaces, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Get place by ID
  getPlaceById: async (id) => {
    const { places } = get();
    const place = places.find(item => item.id === id);
    if (!place) {
      throw new Error('Place not found');
    }
    return place;
  },

  // Toggle bookmark
  toggleBookmark: async (placeId) => {
    const { places, bookmarkedPlaces } = get();
    
    const updatedPlaces = places.map(place =>
      place.id === placeId ? { ...place, isBookmarked: !place.isBookmarked } : place
    );
    
    const place = places.find(p => p.id === placeId);
    let updatedBookmarks;
    
    if (place.isBookmarked) {
      // Remove from bookmarks
      updatedBookmarks = bookmarkedPlaces.filter(p => p.id !== placeId);
    } else {
      // Add to bookmarks
      updatedBookmarks = [...bookmarkedPlaces, { ...place, isBookmarked: true }];
    }
    
    set({ 
      places: updatedPlaces, 
      bookmarkedPlaces: updatedBookmarks 
    });
  },

  // Get bookmarked places
  getBookmarkedPlaces: () => {
    const { bookmarkedPlaces } = get();
    return bookmarkedPlaces;
  },

  // Search places
  searchPlaces: async (query, category = null) => {
    set({ loading: true });
    try {
      const { places } = get();
      let filteredPlaces = places.filter(place =>
        place.name.toLowerCase().includes(query.toLowerCase()) ||
        place.description.toLowerCase().includes(query.toLowerCase())
      );
      
      if (category) {
        filteredPlaces = filteredPlaces.filter(place => place.category === category);
      }
      
      set({ places: filteredPlaces, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },
}));

// Helper function to calculate distance between two coordinates
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return distance;
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}
