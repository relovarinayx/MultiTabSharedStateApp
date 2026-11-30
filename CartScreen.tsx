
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
    isLoading,
  } = useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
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
        onPress: () => removeFromCart(id),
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
        <Text style={styles.emptyText}>
          Your cart is empty. Visit the Shop tab to add products!
        </Text>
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
  productInfo: {
    flex: 1,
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
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 12,
  },
  quantityButton: {
    backgroundColor: '#2563EB',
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
    color: '#1E293B',
  },
});
