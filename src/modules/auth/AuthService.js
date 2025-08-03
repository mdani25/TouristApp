import auth from '@react-native-firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

class AuthService {
  // Login with email and password
  async loginWithEmail(email, password) {
    try {
      const userCredential = await auth().signInWithEmailAndPassword(email, password);
      const token = await userCredential.user.getIdToken();
      await AsyncStorage.setItem('userToken', token);
      return userCredential.user;
    } catch (error) {
      throw error;
    }
  }

  // Sign up with email and password
  async signUpWithEmail(email, password, fullName) {
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(email, password);
      
      // Update profile with display name
      await userCredential.user.updateProfile({
        displayName: fullName,
      });
      
      const token = await userCredential.user.getIdToken();
      await AsyncStorage.setItem('userToken', token);
      return userCredential.user;
    } catch (error) {
      throw error;
    }
  }

  // Logout
  async logout() {
    try {
      await auth().signOut();
      await AsyncStorage.removeItem('userToken');
    } catch (error) {
      throw error;
    }
  }

  // Get current user
  getCurrentUser() {
    return auth().currentUser;
  }

  // Check if user is authenticated
  async isAuthenticated() {
    try {
      const token = await AsyncStorage.getItem('userToken');
      return !!token && !!auth().currentUser;
    } catch (error) {
      return false;
    }
  }

  // Reset password
  async resetPassword(email) {
    try {
      await auth().sendPasswordResetEmail(email);
    } catch (error) {
      throw error;
    }
  }

  // Listen to auth state changes
  onAuthStateChanged(callback) {
    return auth().onAuthStateChanged(callback);
  }
}

export default new AuthService();
