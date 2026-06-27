import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuthStore } from '../store/authStore';
import { supabase } from '../api/supabaseClient';
import { useAIPresenceStore } from '../store/useAIPresenceStore';
import { useCartStore } from '../store/cartStore';

import AuthScreen from '../screens/AuthScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import SearchScreen from '../screens/SearchScreen';
import CartScreen from '../screens/CartScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import OrderConfirmationScreen from '../screens/OrderConfirmationScreen';
import OrderHistoryScreen from '../screens/OrderHistoryScreen';
import RegistryScreen from '../screens/RegistryScreen';
import RegistryDashboardScreen from '../screens/registry/RegistryDashboardScreen';
import CreateRegistryScreen from '../screens/registry/CreateRegistryScreen';
import ContributeScreen from '../screens/registry/ContributeScreen';
import SavedItemsScreen from '../screens/registry/SavedItemsScreen';
import AssistantScreen from '../screens/AssistantScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs({ navigation }: any) {
  const setTab = useAIPresenceStore(state => state.setTab);
  const cartCount = useCartStore(state => state.items.length);

  return (
    <Tab.Navigator 
      screenOptions={{ headerShown: false, tabBarActiveTintColor: '#000' }}
      screenListeners={{
        state: (e) => {
          const tabIndex = e.data.state.index;
          setTab(tabIndex, cartCount);
        },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Assistant" component={AssistantScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} />
      <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} />
      <Stack.Screen name="Registry" component={RegistryScreen} />
      <Stack.Screen name="RegistryDashboard" component={RegistryDashboardScreen} />
      <Stack.Screen name="CreateRegistry" component={CreateRegistryScreen} />
      <Stack.Screen name="Contribute" component={ContributeScreen} />
      <Stack.Screen name="SavedItems" component={SavedItemsScreen} />
    </Stack.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Auth" component={AuthScreen} />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  const { user, setSession } = useAuthStore();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setSession({ id: session.user.id, email: session.user.email! }, session.access_token);
      }
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setSession({ id: session.user.id, email: session.user.email! }, session.access_token);
      } else {
        setSession(null, null);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [setSession]);

  return (
    <NavigationContainer>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
