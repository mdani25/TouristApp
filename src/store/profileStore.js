import { create } from 'zustand';

export const useProfileStore = create((set, get) => ({
  profile: null,
  loading: false,

  // Fetch user profile
  fetchProfile: async () => {
    set({ loading: true });
    try {
      // Mock API call - replace with actual API
      const mockProfile = {
        id: 'user123',
        displayName: 'John Doe',
        email: 'john.doe@example.com',
        profileImage: 'https://example.com/profile.jpg',
        bio: 'Travel enthusiast and food lover. Always planning the next adventure!',
        location: 'New York, USA',
        interests: ['Photography', 'Food', 'Adventure', 'Culture'],
        languages: ['English', 'Spanish'],
        travelStyle: 'Cultural Explorer',
        tripsCount: 12,
        placesVisited: 47,
        buddiesCount: 8,
        joinedDate: '2023-01-15T00:00:00Z',
      };
      
      set({ profile: mockProfile, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Update user profile
  updateProfile: async (updateData) => {
    set({ loading: true });
    try {
      const { profile } = get();
      const updatedProfile = { ...profile, ...updateData };
      
      set({ profile: updatedProfile, loading: false });
      return updatedProfile;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Upload profile image
  uploadProfileImage: async (imageUri) => {
    set({ loading: true });
    try {
      // Mock image upload - replace with actual upload service (Cloudinary, Firebase Storage, etc.)
      const uploadedImageUrl = `https://example.com/uploaded-${Date.now()}.jpg`;
      
      const { profile } = get();
      const updatedProfile = { ...profile, profileImage: uploadedImageUrl };
      
      set({ profile: updatedProfile, loading: false });
      return uploadedImageUrl;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Get trip history
  getTripHistory: async () => {
    try {
      // Mock API call
      const mockTripHistory = [
        {
          id: '1',
          destination: 'Paris, France',
          startDate: '2024-06-15',
          endDate: '2024-06-22',
          status: 'completed',
          totalExpenses: 1850.75,
          placesVisited: 12,
        },
        {
          id: '2',
          destination: 'Tokyo, Japan',
          startDate: '2024-03-10',
          endDate: '2024-03-20',
          status: 'completed',
          totalExpenses: 2340.50,
          placesVisited: 18,
        },
        {
          id: '3',
          destination: 'Barcelona, Spain',
          startDate: '2024-09-05',
          endDate: '2024-09-12',
          status: 'upcoming',
          totalExpenses: 0,
          placesVisited: 0,
        },
      ];
      
      return mockTripHistory;
    } catch (error) {
      throw error;
    }
  },

  // Update travel preferences
  updateTravelPreferences: async (preferences) => {
    set({ loading: true });
    try {
      const { profile } = get();
      const updatedProfile = { 
        ...profile, 
        travelPreferences: preferences 
      };
      
      set({ profile: updatedProfile, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Clear profile data
  clearProfile: () => {
    set({ profile: null });
  },
}));
