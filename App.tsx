
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { CartProvider } from './CartContext';
import ShopScreen from './ShopScreen';
import CartScreen from './CartScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#2563EB',
            },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            tabBarActiveTintColor: '#2563EB',
            tabBarInactiveTintColor: '#64748B',
          }}
        >
          <Tab.Screen
            name="Shop"
            component={ShopScreen}
            options={{
              title: 'My Shop',
              tabBarLabel: 'Shop',
            }}
          />

          <Tab.Screen
            name="Cart"
            component={CartScreen}
            options={{
              title: 'My Cart',
              tabBarLabel: 'Cart',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
