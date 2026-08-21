"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];

  addToCart: (item: CartItem) => void;

  removeFromCart: (id: string) => void;

  updateQuantity: (
    id: string,
    quantity: number
  ) => void;

  increaseQty: (id: string) => void;

  decreaseQty: (id: string) => void;

  clearCart: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);

  // LOAD CART
  useEffect(() => {
    try {
      const saved = localStorage.getItem("cart");

      if (!saved) {
        return;
      }

      const parsed: unknown = JSON.parse(saved);

      if (!Array.isArray(parsed)) {
        return;
      }

      const validCart: CartItem[] = parsed
        .filter((item): item is CartItem => {
          return (
            item !== null &&
            typeof item === "object" &&
            "id" in item &&
            "name" in item &&
            "price" in item &&
            "image" in item &&
            "quantity" in item &&
            typeof item.id === "string" &&
            typeof item.name === "string" &&
            typeof item.price === "number" &&
            typeof item.image === "string" &&
            typeof item.quantity === "number"
          );
        });

      setCart(validCart);
    } catch (error) {
      console.error("Cart loading error:", error);
      localStorage.removeItem("cart");
      setCart([]);
    }
  }, []);

  // SAVE CART
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ADD TO CART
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

  // REMOVE FROM CART
  const removeFromCart = (id: string) => {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => item.id !== id
      )
    );
  };

  // UPDATE QUANTITY
  const updateQuantity = (
    id: string,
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

  // INCREASE QUANTITY
  const increaseQty = (id: string) => {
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

  // DECREASE QUANTITY
  const decreaseQty = (id: string) => {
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

  // CLEAR CART
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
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
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}