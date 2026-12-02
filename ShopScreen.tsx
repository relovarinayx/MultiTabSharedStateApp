
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  Alert,
  TextInput,
} from 'react-native';

import { useCart, Product } from './CartContext';

const products: Product[] = [
  { id: 1, name: 'T-Shirt', price: 250 },
  { id: 2, name: 'Jeans', price: 500 },
  { id: 3, name: 'Sneakers', price: 1200 },
  { id: 4, name: 'Backpack', price: 650 },
  { id: 5, name: 'Cap', price: 150 },
];

export default function ShopScreen() {
  const { addToCart, isLoading } = useCart();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter((product) =>
  product.name.toLowerCase().includes(searchQuery.toLowerCase())
);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    Alert.alert('Success', `${product.name} added to cart!`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome to Our Shop</Text>
      <Text style={styles.subtitle}>
        Choose your favorite products.
      </Text>
        <TextInput
  style={styles.searchInput}
  placeholder="Search products..."
  value={searchQuery}
  onChangeText={setSearchQuery}
/>

      {isLoading && (
        <Text style={styles.loading}>Updating cart...</Text>
      )}

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <View>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.price}>
                ₱{item.price.toLocaleString()}
              </Text>
            </View>

            <Pressable
              style={styles.addButton}
              onPress={() => handleAddToCart(item)}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>Add to Cart</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FDF4',
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#14532D',
    marginTop: 20,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 20,
  },
  loading: {
    color: '#16A34A',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#14532D',
  },
  price: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 5,
  },
  addButton: {
    backgroundColor: '#16A34A',
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    marginBottom: 15,
    fontSize: 16,
    color: '#14532D',
  },
  emptyText: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 16,
    marginTop: 30,
  },
});