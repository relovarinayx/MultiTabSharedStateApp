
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

interface CartContextType {
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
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
  const [cart, setCart] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const addToCart = (product: Product) => {
    setIsLoading(true);

    setTimeout(() => {
      setCart((previousCart) => [...previousCart, product]);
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

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, isLoading }}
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
