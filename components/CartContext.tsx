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
  weight?: string;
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

  cartCount: number;
}

const CART_KEY = "morya-cart";

const CartContext =
  createContext<CartContextType | null>(null);

export function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cart, setCart] =
    useState<CartItem[]>([]);

  /* =========================
     LOAD CART
  ========================= */

  useEffect(() => {
    try {
      const saved =
        localStorage.getItem(CART_KEY);

      if (!saved) {
        setCart([]);
        return;
      }

      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        setCart(parsed);
      } else {
        setCart([]);
      }
    } catch (error) {
      console.error(
        "Cart loading error:",
        error
      );

      localStorage.removeItem(CART_KEY);
      setCart([]);
    }
  }, []);

  /* =========================
     SAVE CART
  ========================= */

  useEffect(() => {
    try {
      localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
      );
    } catch (error) {
      console.error(
        "Cart saving error:",
        error
      );
    }
  }, [cart]);

  /* =========================
     LISTEN FOR CART UPDATES
  ========================= */

  useEffect(() => {
    const handleCartUpdated = () => {
      try {
        const saved =
          localStorage.getItem(CART_KEY);

        if (!saved) {
          setCart([]);
          return;
        }

        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setCart(parsed);
        }
      } catch (error) {
        console.error(
          "Cart update error:",
          error
        );
      }
    };

    window.addEventListener(
      "cartUpdated",
      handleCartUpdated
    );

    return () => {
      window.removeEventListener(
        "cartUpdated",
        handleCartUpdated
      );
    };
  }, []);

  /* =========================
     ADD TO CART
  ========================= */

  const addToCart = (
    item: CartItem
  ) => {
    setCart((prev) => {
      const existing =
        prev.find(
          (product) =>
            product.id === item.id
        );

      if (existing) {
        return prev.map(
          (product) =>
            product.id === item.id
              ? {
                  ...product,
                  quantity:
                    product.quantity +
                    item.quantity,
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

  const removeFromCart = (
    id: string
  ) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          item.id !== id
      )
    );
  };

  /* =========================
     UPDATE QUANTITY
  ========================= */

  const updateQuantity = (
    id: string,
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
          (item) =>
            item.quantity > 0
        )
    );
  };

  /* =========================
     INCREASE QUANTITY
  ========================= */

  const increaseQty = (
    id: string
  ) => {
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

  const decreaseQty = (
    id: string
  ) => {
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
          (item) =>
            item.quantity > 0
        )
    );
  };

  /* =========================
     CLEAR CART
  ========================= */

  const clearCart = () => {
    setCart([]);
  };

  /* =========================
     TOTAL ITEM QUANTITY
  ========================= */

  const cartCount = cart.reduce(
    (total, item) =>
      total +
      Number(item.quantity || 0),
    0
  );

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
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

/* =========================
   USE CART
========================= */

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