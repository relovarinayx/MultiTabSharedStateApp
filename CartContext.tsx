
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from 'react';

export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  clearCart: () => void;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export const CartProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const addToCart = (product: Product) => {
    setIsLoading(true);

    setTimeout(() => {
      setCart((previousCart) => {
        const existingProduct = previousCart.find(
          (item) => item.id === product.id
        );

        if (existingProduct) {
          return previousCart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }

        return [...previousCart, { ...product, quantity: 1 }];
      });

      setIsLoading(false);
    }, 1000);
  };

  const removeFromCart = (id: number) => {
  setIsLoading(true);

  setTimeout(() => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );

    setIsLoading(false);
  }, 1000);
};

const clearCart = () => {
  setIsLoading(true);

  setTimeout(() => {
    setCart([]);
    setIsLoading(false);
  }, 1000);
};
  const increaseQuantity = (id: number) => {
  setCart((previousCart) =>
    previousCart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
};

const decreaseQuantity = (id: number) => {
  setCart((previousCart) =>
    previousCart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};

 return (
  <CartContext.Provider
  value={{
    cart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    isLoading,
  }}
>
  {children}
</CartContext.Provider>
);
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
};
