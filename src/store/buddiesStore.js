import { create } from 'zustand';

export const useBuddiesStore = create((set, get) => ({
  buddies: [],
  buddyRequests: [],
  loading: false,

  // Fetch all potential buddies
  fetchBuddies: async () => {
    set({ loading: true });
    try {
      // Mock API call - replace with actual API
      const mockBuddies = [
        {
          id: '1',
          name: 'Sarah Johnson',
          age: 28,
          profileImage: 'https://example.com/sarah.jpg',
          destination: 'Paris, France',
          startDate: '2024-08-15',
          endDate: '2024-08-22',
          budget: '$2000-3000',
          bio: 'Love exploring art museums and trying local cuisine. Looking for travel companions to share experiences!',
          interests: ['Art', 'Food', 'Photography', 'Museums'],
          languages: ['English', 'French'],
          travelStyle: 'Cultural Explorer',
        },
        {
          id: '2',
          name: 'Mike Chen',
          age: 32,
          profileImage: 'https://example.com/mike.jpg',
          destination: 'Tokyo, Japan',
          startDate: '2024-09-10',
          endDate: '2024-09-20',
          budget: '$3000-4000',
          bio: 'Adventure seeker and tech enthusiast. Always up for discovering hidden gems and local experiences.',
          interests: ['Technology', 'Adventure', 'Anime', 'Street Food'],
          languages: ['English', 'Mandarin', 'Japanese'],
          travelStyle: 'Adventure Seeker',
        },
      ];
      
      set({ buddies: mockBuddies, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Get buddy by ID
  getBuddyById: async (id) => {
    const { buddies } = get();
    const buddy = buddies.find(item => item.id === id);
    if (!buddy) {
      throw new Error('Buddy not found');
    }
    return buddy;
  },

  // Send buddy request
  sendBuddyRequest: async (buddyId) => {
    set({ loading: true });
    try {
      const { buddyRequests } = get();
      const newRequest = {
        id: Date.now().toString(),
        buddyId,
        status: 'pending',
        sentAt: new Date().toISOString(),
      };
      
      set({ 
        buddyRequests: [...buddyRequests, newRequest], 
        loading: false 
      });
      
      return newRequest;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Accept buddy request
  acceptBuddyRequest: async (requestId) => {
    set({ loading: true });
    try {
      const { buddyRequests } = get();
      const updatedRequests = buddyRequests.map(request =>
        request.id === requestId ? { ...request, status: 'accepted' } : request
      );
      
      set({ buddyRequests: updatedRequests, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Decline buddy request
  declineBuddyRequest: async (requestId) => {
    set({ loading: true });
    try {
      const { buddyRequests } = get();
      const updatedRequests = buddyRequests.map(request =>
        request.id === requestId ? { ...request, status: 'declined' } : request
      );
      
      set({ buddyRequests: updatedRequests, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Search buddies by destination or interests
  searchBuddies: async (query) => {
    set({ loading: true });
    try {
      const { buddies } = get();
      const filteredBuddies = buddies.filter(buddy =>
        buddy.name.toLowerCase().includes(query.toLowerCase()) ||
        buddy.destination.toLowerCase().includes(query.toLowerCase()) ||
        buddy.interests.some(interest => 
          interest.toLowerCase().includes(query.toLowerCase())
        )
      );
      
      set({ buddies: filteredBuddies, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Get buddy requests
  getBuddyRequests: () => {
    const { buddyRequests } = get();
    return buddyRequests;
  },
}));
