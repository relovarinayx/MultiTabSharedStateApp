
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';

import { useCart } from './CartContext';

export default function CartScreen() {
  const {
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  isLoading,
} = useCart();

  const totalItems = cart.reduce(
  (total, item) => total + item.quantity,
  0
);
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Confirm before removing a product
  const confirmRemove = (id: number, name: string) => {
    Alert.alert(
      'Remove Product',
      `Are you sure you want to remove ${name} from your cart?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => removeFromCart(id)  
        }
        
      ]
    );
  };
  const confirmClearCart = () => {
  Alert.alert(
    'Clear Cart',
    'Are you sure you want to remove all products from your cart?',
    [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Clear All',
        style: 'destructive',
        onPress: clearCart,
      },
    ]
  );
};

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Shopping Cart</Text>

      {isLoading && (
        <Text style={styles.loading}>Updating cart...</Text>
      )}

      {cart.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
          <Text style={styles.emptyText}>
            You haven't added any products yet.
          </Text>
          <Text style={styles.emptyHint}>
            Visit the Shop tab to start shopping!
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.cartItem}>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>
                    {item.name}
                  </Text>

                  <Text style={styles.price}>
                    ₱{item.price.toLocaleString()} x {item.quantity}
                  </Text>

                  <View style={styles.quantityContainer}>
                    <Pressable
                      style={styles.quantityButton}
                      onPress={() => decreaseQuantity(item.id)}
                      disabled={isLoading}
                    >
                      <Text style={styles.quantityButtonText}>-</Text>
                    </Pressable>

                    <Text style={styles.quantityText}>
                      {item.quantity}
                    </Text>

                    <Pressable
                      style={styles.quantityButton}
                      onPress={() => increaseQuantity(item.id)}
                      disabled={isLoading}
                    >
                      <Text style={styles.quantityButtonText}>+</Text>
                    </Pressable>
                  </View>
                </View>

                <Pressable
                  style={styles.removeButton}
                  onPress={() => confirmRemove(item.id, item.name)}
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

<Pressable
  style={styles.clearCartButton}
  onPress={confirmClearCart}
  disabled={isLoading}
>
  <Text style={styles.clearCartButtonText}>
    Clear Cart
  </Text>
</Pressable>
        </>
      )}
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
    marginBottom: 20,
  },
  loading: {
    color: '#16A34A',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#14532D',
    marginBottom: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 10,
    fontSize: 16,
  },
  emptyHint: {
    fontSize: 14,
    color: '#16A34A',
    marginTop: 8,
    textAlign: 'center',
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
  removeButton: {
    backgroundColor: '#16A34A',
    padding: 10,
    borderRadius: 8,
    marginLeft: 10,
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
    borderTopColor: '#BBF7D0',
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#14532D',
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#16A34A',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 12,
  },
  quantityButton: {
    backgroundColor: '#16A34A',
    width: 30,
    height: 30,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#14532D',
  },
  clearCartButton: {
    backgroundColor: '#15803D',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  clearCartButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
