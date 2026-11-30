
import React from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';

import { useCart } from './CartContext';

export default function CartScreen() {
  const { cart, removeFromCart, isLoading } = useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Shopping Cart</Text>

      {isLoading && (
        <Text style={styles.loading}>Updating cart...</Text>
      )}

      {cart.length === 0 ? (
        <Text style={styles.emptyText}>
          Your cart is empty. Visit the Shop tab to add products!
        </Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item, index) =>
              `${item.id}-${index}`
            }
            renderItem={({ item }) => (
              <View style={styles.cartItem}>
                <View>
                  <Text style={styles.productName}>
                    {item.name}
                  </Text>
                  <Text style={styles.price}>
                    ₱{item.price.toLocaleString()}
                  </Text>
                </View>

                <Pressable
                  style={styles.removeButton}
                  onPress={() => removeFromCart(item.id)}
                  disabled={isLoading}
                >
                  <Text style={styles.buttonText}>Remove</Text>
                </Pressable>
              </View>
            )}
          />

          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalPrice}>
              ₱{totalPrice.toLocaleString()}
            </Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 20,
    marginBottom: 20,
  },
  loading: {
    color: '#2563EB',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  emptyText: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 40,
    fontSize: 16,
  },
  cartItem: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  price: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 5,
  },
  removeButton: {
    backgroundColor: '#DC2626',
    padding: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#CBD5E1',
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
  },
});
