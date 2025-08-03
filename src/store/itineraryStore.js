import { create } from 'zustand';

export const useItineraryStore = create((set, get) => ({
  itineraries: [],
  loading: false,
  currentItinerary: null,

  // Fetch all itineraries
  fetchItineraries: async () => {
    set({ loading: true });
    try {
      // Mock API call - replace with actual API
      const mockItineraries = [
        {
          id: '1',
          title: 'Paris Adventure',
          destination: 'Paris, France',
          duration: 5,
          budget: 2000,
          notes: 'Romantic getaway',
          createdAt: '2024-01-15T10:00:00Z',
        },
        {
          id: '2',
          title: 'Tokyo Explorer',
          destination: 'Tokyo, Japan',
          duration: 7,
          budget: 3000,
          notes: 'Cultural immersion',
          createdAt: '2024-02-20T15:30:00Z',
        },
      ];
      
      set({ itineraries: mockItineraries, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Create new itinerary
  createItinerary: async (itineraryData) => {
    set({ loading: true });
    try {
      // Mock API call - replace with actual API
      const newItinerary = {
        id: Date.now().toString(),
        ...itineraryData,
      };
      
      const { itineraries } = get();
      set({ 
        itineraries: [newItinerary, ...itineraries], 
        loading: false 
      });
      
      return newItinerary;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Get itinerary by ID
  getItineraryById: async (id) => {
    const { itineraries } = get();
    const itinerary = itineraries.find(item => item.id === id);
    if (!itinerary) {
      throw new Error('Itinerary not found');
    }
    return itinerary;
  },

  // Update itinerary
  updateItinerary: async (id, updateData) => {
    set({ loading: true });
    try {
      const { itineraries } = get();
      const updatedItineraries = itineraries.map(itinerary =>
        itinerary.id === id ? { ...itinerary, ...updateData } : itinerary
      );
      
      set({ itineraries: updatedItineraries, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Delete itinerary
  deleteItinerary: async (id) => {
    set({ loading: true });
    try {
      const { itineraries } = get();
      const filteredItineraries = itineraries.filter(itinerary => itinerary.id !== id);
      
      set({ itineraries: filteredItineraries, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Set current itinerary
  setCurrentItinerary: (itinerary) => {
    set({ currentItinerary: itinerary });
  },
}));
