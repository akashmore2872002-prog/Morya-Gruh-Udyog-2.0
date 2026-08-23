import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "मोरया गृहउद्योग",
  description:
    "Authentic homemade Maharashtrian snacks and sweets by मोरया गृहउद्योग.",

  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr">

      <body className="min-h-screen">

        <CartProvider>
          {children}
        </CartProvider>

      </body>

    </html>
  );
}