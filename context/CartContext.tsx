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


  /* =========================
     LOAD CART
  ========================= */

  useEffect(() => {
    try {
      const saved = localStorage.getItem("cart");

      if (!saved) {
        return;
      }

      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        setCart(parsed);
      }
    } catch {
      localStorage.removeItem("cart");
      setCart([]);
    }
  }, []);


  /* =========================
     SAVE CART
  ========================= */

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);


  /* =========================
     ADD TO CART
  ========================= */

  const addToCart = (item: CartItem) => {
    setCart((prev) => {

      const existing = prev.find(
        (product) => product.id === item.id
      );

      if (existing) {
        return prev.map((product) =>
          product.id === item.id
            ? {
                ...product,
                quantity:
                  product.quantity + item.quantity,
              }
            : product
        );
      }

      return [...prev, item];
    });
  };


  /* =========================
     REMOVE FROM CART
  ========================= */

  const removeFromCart = (id: number) => {
    setCart((prev) =>
      prev.filter(
        (item) => item.id !== id
      )
    );
  };


  /* =========================
     UPDATE QUANTITY
  ========================= */

  const updateQuantity = (
    id: number,
    quantity: number
  ) => {
    setCart((prev) =>
      prev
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


  /* =========================
     INCREASE QUANTITY
  ========================= */

  const increaseQty = (id: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    );
  };


  /* =========================
     DECREASE QUANTITY
  ========================= */

  const decreaseQty = (id: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity:
                  item.quantity - 1,
              }
            : item
        )
        .filter(
          (item) => item.quantity > 0
        )
    );
  };


  /* =========================
     CLEAR CART
  ========================= */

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
  const context =
    useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}