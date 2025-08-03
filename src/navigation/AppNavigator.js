import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { useAuthStore } from '../store/authStore';

// Auth Screens
import LoginScreen from '../modules/auth/LoginScreen';
import SignUpScreen from '../modules/auth/SignUpScreen';
import ForgotPasswordScreen from '../modules/auth/ForgotPasswordScreen';

// Main App Screens
import ItineraryListScreen from '../modules/itinerary/ItineraryListScreen';
import CreateItineraryScreen from '../modules/itinerary/CreateItineraryScreen';
import ItineraryDetailsScreen from '../modules/itinerary/ItineraryDetailsScreen';

import ExpenseListScreen from '../modules/expenses/ExpenseListScreen';
import AddExpenseScreen from '../modules/expenses/AddExpenseScreen';
import ExpenseAnalyticsScreen from '../modules/expenses/ExpenseAnalyticsScreen';

import PlacesListScreen from '../modules/places/PlacesListScreen';
import MapScreen from '../modules/places/MapScreen';
import PlaceDetailsScreen from '../modules/places/PlaceDetailsScreen';

import BuddiesListScreen from '../modules/buddies/BuddiesListScreen';
import BuddyProfileScreen from '../modules/buddies/BuddyProfileScreen';
import ChatScreen from '../modules/buddies/ChatScreen';

import ProfileScreen from '../modules/profile/ProfileScreen';
import EditProfileScreen from '../modules/profile/EditProfileScreen';

import SettingsScreen from '../modules/settings/SettingsScreen';
import NotificationsScreen from '../modules/notifications/NotificationsScreen';
import OfflineDataScreen from '../modules/offline/OfflineDataScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Auth Stack
const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#2196F3' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="SignUp" component={SignUpScreen} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
  </Stack.Navigator>
);

// Itinerary Stack
const ItineraryStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#2196F3' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen 
      name="ItineraryList" 
      component={ItineraryListScreen}
      options={{ title: 'My Itineraries' }}
    />
    <Stack.Screen 
      name="CreateItinerary" 
      component={CreateItineraryScreen}
      options={{ title: 'Create Itinerary' }}
    />
    <Stack.Screen 
      name="ItineraryDetails" 
      component={ItineraryDetailsScreen}
      options={{ title: 'Itinerary Details' }}
    />
  </Stack.Navigator>
);

// Expenses Stack
const ExpensesStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#4CAF50' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen 
      name="ExpenseList" 
      component={ExpenseListScreen}
      options={{ title: 'Expenses' }}
    />
    <Stack.Screen 
      name="AddExpense" 
      component={AddExpenseScreen}
      options={{ title: 'Add Expense' }}
    />
    <Stack.Screen 
      name="ExpenseAnalytics" 
      component={ExpenseAnalyticsScreen}
      options={{ title: 'Analytics' }}
    />
  </Stack.Navigator>
);

// Places Stack
const PlacesStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#FF9800' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen 
      name="PlacesList" 
      component={PlacesListScreen}
      options={{ title: 'Places' }}
    />
    <Stack.Screen 
      name="Map" 
      component={MapScreen}
      options={{ title: 'Map' }}
    />
    <Stack.Screen 
      name="PlaceDetails" 
      component={PlaceDetailsScreen}
      options={{ title: 'Place Details' }}
    />
  </Stack.Navigator>
);

// Buddies Stack
const BuddiesStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#9C27B0' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen 
      name="BuddiesList" 
      component={BuddiesListScreen}
      options={{ title: 'Travel Buddies' }}
    />
    <Stack.Screen 
      name="BuddyProfile" 
      component={BuddyProfileScreen}
      options={{ title: 'Buddy Profile' }}
    />
    <Stack.Screen 
      name="Chat" 
      component={ChatScreen}
      options={{ title: 'Chat' }}
    />
  </Stack.Navigator>
);

// Profile Stack
const ProfileStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#607D8B' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen 
      name="Profile" 
      component={ProfileScreen}
      options={{ title: 'My Profile' }}
    />
    <Stack.Screen 
      name="EditProfile" 
      component={EditProfileScreen}
      options={{ title: 'Edit Profile' }}
    />
    <Stack.Screen 
      name="Settings" 
      component={SettingsScreen}
      options={{ title: 'Settings' }}
    />
    <Stack.Screen 
      name="Notifications" 
      component={NotificationsScreen}
      options={{ title: 'Notifications' }}
    />
    <Stack.Screen 
      name="OfflineData" 
      component={OfflineDataScreen}
      options={{ title: 'Offline Data' }}
    />
  </Stack.Navigator>
);

// Main Tab Navigator
const MainTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;

        switch (route.name) {
          case 'Itinerary':
            iconName = 'event-note';
            break;
          case 'Expenses':
            iconName = 'attach-money';
            break;
          case 'Places':
            iconName = 'place';
            break;
          case 'Buddies':
            iconName = 'people';
            break;
          case 'Profile':
            iconName = 'person';
            break;
          default:
            iconName = 'circle';
        }

        return <Icon name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#2196F3',
      tabBarInactiveTintColor: 'gray',
      headerShown: false,
    })}
  >
    <Tab.Screen name="Itinerary" component={ItineraryStack} />
    <Tab.Screen name="Expenses" component={ExpensesStack} />
    <Tab.Screen name="Places" component={PlacesStack} />
    <Tab.Screen name="Buddies" component={BuddiesStack} />
    <Tab.Screen name="Profile" component={ProfileStack} />
  </Tab.Navigator>
);

// Root Navigator
const AppNavigator = () => {
  // Get authentication status from the auth store
  const { isAuthenticated } = useAuthStore();

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default AppNavigator;
