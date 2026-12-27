import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartProvider } from "@/components/cart-provider";
import { ToastProvider } from "@/components/toast";

export const metadata: Metadata = {
  title: {
    default: "AUREA · Objetos con alma",
    template: "%s · AUREA",
  },
  description:
    "Cerámica, textil, iluminación y decoración hechas a mano. Objetos para el hogar pensados para durar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full">
      <body className="flex min-h-full flex-col">
        <ToastProvider>
          <CartProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
