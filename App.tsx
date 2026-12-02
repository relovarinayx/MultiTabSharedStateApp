
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { CartProvider, useCart } from './CartContext';
import ShopScreen from './ShopScreen';
import CartScreen from './CartScreen';

const Tab = createBottomTabNavigator();

function MainTabs() {
  const { cart } = useCart();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#16A34A',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerTitleAlign: 'center',

          tabBarActiveTintColor: '#16A34A',
          tabBarInactiveTintColor: '#64748B',

          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#BBF7D0',
            borderTopWidth: 1,
            height: 65,
            paddingBottom: 8,
            paddingTop: 8,
          },

          tabBarLabelStyle: {
            fontWeight: 'bold',
            fontSize: 13,
          },

          tabBarBadgeStyle: {
            backgroundColor: '#16A34A',
            color: '#FFFFFF',
            fontWeight: 'bold',
          },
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
            tabBarBadge: cartCount > 0 ? cartCount : undefined,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MainTabs />
    </CartProvider>
  );
}
