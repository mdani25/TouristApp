# 🧳 Tourist App - React Native

A comprehensive travel companion app built with React Native, featuring itinerary planning, expense tracking, place discovery, travel buddy connections, and offline-first architecture.

![React Native](https://img.shields.io/badge/React%20Native-0.80.2-blue.svg)
![Firebase](https://img.shields.io/badge/Firebase-Auth-orange.svg)
![SQLite](https://img.shields.io/badge/SQLite-Storage-green.svg)
![Zustand](https://img.shields.io/badge/Zustand-State%20Management-purple.svg)

## 🚀 Quick Start

### Demo Login
- **Email**: `demo@touristapp.com`
- **Password**: `demo123`

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/TouristApp.git
cd TouristApp

# Install dependencies
npm install

# For iOS
cd ios && pod install && cd ..

# Run the app
npm run android  # For Android
npm run ios      # For iOS
```

## ✨ Features

### 🔐 **Authentication**
- Firebase Authentication
- Demo login for testing
- JWT token management
- Secure session handling

### 🗺️ **Itinerary Management**
- Create and manage travel plans
- Day-wise activity planning
- Offline storage with SQLite
- Search and filter functionality

### 💰 **Expense Tracking**
- Add expenses with categories
- Budget analytics with charts
- Real-time budget monitoring
- Expense categorization

### 📍 **Places & Maps**
- Google Maps integration
- Place discovery and reviews
- Bookmark favorite locations
- Location-based services

### 👥 **Travel Buddies**
- Connect with fellow travelers
- Real-time chat functionality
- Profile management
- Travel companion matching

### ⚙️ **Settings & Profile**
- User profile customization
- App preferences
- Notification controls
- Privacy settings

### 📱 **Offline Support**
- SQLite database for offline data
- Sync status tracking
- Offline-first architecture
- Background data synchronization

## 🛠️ Tech Stack

- **Framework**: React Native 0.80.2
- **Navigation**: React Navigation 6.x
- **State Management**: Zustand
- **Database**: SQLite (react-native-sqlite-storage)
- **Authentication**: Firebase Auth
- **Maps**: React Native Maps (Google Maps)
- **Icons**: React Native Vector Icons
- **Charts**: React Native Chart Kit
- **Local Storage**: AsyncStorage

## 📁 Project Structure

```
src/
├── modules/              # Feature modules
│   ├── auth/            # Authentication screens
│   ├── itinerary/       # Travel planning
│   ├── expenses/        # Expense tracking
│   ├── places/          # Places and maps
│   ├── buddies/         # Travel companions
│   ├── profile/         # User profile
│   ├── settings/        # App settings
│   ├── notifications/   # Notifications
│   └── offline/         # Offline data management
├── store/               # Zustand state stores
│   ├── authStore.js
│   ├── itineraryStore.js
│   ├── expenseStore.js
│   └── ...
├── services/            # Business logic
│   ├── LocationService.js
│   └── OfflineStorageService.js
├── navigation/          # Navigation setup
│   └── AppNavigator.js
└── components/          # Reusable components
```

## 📱 Demo Features

The app includes comprehensive demo data:

- ✅ Sample itineraries with destinations
- ✅ Mock expense data with categories  
- ✅ Example places and bookmarks
- ✅ Dummy travel buddy profiles
- ✅ Chat message simulations

## 🔧 Configuration

### Firebase Setup (Optional for Demo)

1. Create a Firebase project
2. Download `google-services.json` → `android/app/`
3. Download `GoogleService-Info.plist` → `ios/TouristApp/`
4. Update `authStore.js` to remove demo credentials

### Google Maps API (Optional)

1. Get API key from Google Cloud Console
2. Add to `android/app/src/main/AndroidManifest.xml`
3. Add to `ios/TouristApp/Info.plist`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

---

**Happy Traveling! 🌍✈️**

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
