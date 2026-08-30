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
}

const CartContext =
  createContext<CartContextType | null>(null);

const CART_KEY = "morya-cart";

export function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cart, setCart] =
    useState<CartItem[]>([]);

  const [loaded, setLoaded] =
    useState(false);

  /* =========================
     LOAD CART
  ========================= */

  useEffect(() => {
    try {
      const saved =
        localStorage.getItem(CART_KEY);

      if (saved) {
        const parsed =
          JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setCart(parsed);
        }
      }
    } catch (error) {
      console.error(
        "Unable to load cart:",
        error
      );

      setCart([]);
    }

    setLoaded(true);
  }, []);

  /* =========================
     SAVE CART
  ========================= */

  useEffect(() => {
    if (!loaded) {
      return;
    }

    try {
      localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
      );
    } catch (error) {
      console.error(
        "Unable to save cart:",
        error
      );
    }
  }, [cart, loaded]);

  /* =========================
     LISTEN FOR CART CHANGES
  ========================= */

  useEffect(() => {
    const handleCartUpdated = () => {
      try {
        const saved =
          localStorage.getItem(
            CART_KEY
          );

        if (!saved) {
          setCart([]);
          return;
        }

        const parsed =
          JSON.parse(saved);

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

    window.addEventListener(
      "storage",
      handleCartUpdated
    );

    return () => {
      window.removeEventListener(
        "cartUpdated",
        handleCartUpdated
      );

      window.removeEventListener(
        "storage",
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
    if (quantity < 1) {
      return;
    }

    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity,
            }
          : item
      )
    );
  };

  /* =========================
     INCREASE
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
     DECREASE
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

    localStorage.removeItem(
      CART_KEY
    );

    window.dispatchEvent(
      new Event("cartUpdated")
    );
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