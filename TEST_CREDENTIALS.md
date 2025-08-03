# 🔐 Tourist App - Test Login Credentials

## Demo Login (For Testing Without Firebase)

Use these credentials to test the app without setting up Firebase:

### 📱 **Demo Account:**
- **Email**: `demo@touristapp.com`
- **Password**: `demo123`

---

## 🚀 **How to Login:**

1. **Open the Tourist App**
2. **Enter the demo credentials:**
   - Email: `demo@touristapp.com`
   - Password: `demo123`
3. **Tap Login button**
4. **You'll be logged in as "Demo User"**

---

## 📋 **What You Can Test:**

### ✅ **Available Features:**
- **Navigation**: All 5 main tabs (Itinerary, Expenses, Places, Buddies, Profile)
- **Screens**: All 20+ screens are accessible
- **State Management**: Zustand stores with mock data
- **Offline Storage**: SQLite database operations
- **UI Components**: Forms, lists, buttons, navigation

### 🔄 **Mock Data Included:**
- Sample itineraries
- Demo expenses with categories
- Example places and bookmarks
- Dummy travel buddies
- Profile information

---

## 🛠️ **For Production Setup:**

To use real Firebase authentication:

1. **Remove demo credentials** from `authStore.js`
2. **Set up Firebase project** 
3. **Add `google-services.json`** to `android/app/`
4. **Add `GoogleService-Info.plist`** to `ios/TouristApp/`
5. **Create real user accounts** in Firebase Console

---

## 📱 **App Features to Test:**

### 🗺️ **Itinerary Module**
- Create new travel plans
- View itinerary details
- Search and filter

### 💰 **Expenses Module**
- Add expenses with categories
- View expense analytics
- Budget tracking

### 📍 **Places Module**
- Browse places list
- View map (needs Google Maps API)
- Bookmark locations

### 👥 **Buddies Module**
- View travel buddies
- Chat interface
- Profile viewing

### ⚙️ **Profile & Settings**
- Edit profile information
- App settings
- Notifications
- Offline data management

---

## 🚨 **Important Notes:**

1. **Demo Mode**: The demo login bypasses Firebase authentication
2. **Mock Data**: All data is simulated for testing purposes
3. **Offline First**: App works without internet connection
4. **Remove Demo**: Delete demo credentials before production release

---

## 🎯 **Quick Start:**

```bash
# Install dependencies
npm install

# Run on Android
npm run android

# Run on iOS
npm run ios
```

**Login with demo@touristapp.com / demo123 and start exploring!** 🌟
