"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  cartLoaded: boolean;

  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  increaseQty: (id: number) => void;
  decreaseQty: (id: number) => void;
  clearCart: () => void;
}

const CartContext =
  createContext<CartContextType | null>(null);

export function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartLoaded, setCartLoaded] = useState(false);

  /*
   * LOAD CART FROM LOCAL STORAGE
   */
  useEffect(() => {
    try {
      const saved = localStorage.getItem("cart");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setCart(parsed);
        }
      }
    } catch (error) {
      console.error("Could not load cart:", error);
      localStorage.removeItem("cart");
      setCart([]);
    } finally {
      setCartLoaded(true);
    }
  }, []);

  /*
   * SAVE CART
   *
   * Do not save the initial empty state before
   * localStorage has been loaded.
   */
  useEffect(() => {
    if (!cartLoaded) {
      return;
    }

    try {
      localStorage.setItem(
        "cart",
        JSON.stringify(cart)
      );
    } catch (error) {
      console.error("Could not save cart:", error);
    }
  }, [cart, cartLoaded]);

  /*
   * ADD TO CART
   */
  const addToCart = (item: CartItem) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (product) => product.id === item.id
      );

      if (existing) {
        return previousCart.map((product) =>
          product.id === item.id
            ? {
                ...product,
                quantity:
                  product.quantity + item.quantity,
              }
            : product
        );
      }

      return [...previousCart, item];
    });
  };

  /*
   * REMOVE FROM CART
   */
  const removeFromCart = (id: number) => {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => item.id !== id
      )
    );
  };

  /*
   * UPDATE QUANTITY
   */
  const updateQuantity = (
    id: number,
    quantity: number
  ) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity,
              }
            : item
        )
        .filter(
          (item) => item.quantity > 0
        )
    );
  };

  /*
   * INCREASE QUANTITY
   */
  const increaseQty = (id: number) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  /*
   * DECREASE QUANTITY
   */
  const decreaseQty = (id: number) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter(
          (item) => item.quantity > 0
        )
    );
  };

  /*
   * CLEAR CART
   */
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartLoaded,
        addToCart,
        removeFromCart,
        updateQuantity,
        increaseQty,
        decreaseQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context =
    useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}