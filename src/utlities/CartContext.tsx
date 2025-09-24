import { createContext, useState, useContext,type ReactNode, useEffect } from "react";
import type { ProductType } from "../types/productType";

export type CartItem = ProductType & { quantity: number };

export const ProductContext = createContext<{
  products: CartItem[];
  addProduct: (product: ProductType) => void;
  removeProduct: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
} | null>(null);

interface CartProviderProps {
  children: ReactNode;
}

const CartProvider = ({ children }: CartProviderProps) => {
  const [products, setProducts] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setProducts(JSON.parse(storedCart));
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(products));
  }, [products]);

  const addProduct = (product: ProductType) => {
    setProducts(prev => {
      const existing = prev.find(p => p._id === product._id);
      if (existing) {
        return prev.map(p =>
          p._id === product._id ? { ...p, quantity: p.quantity + 1 } : p
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p._id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) return;
    setProducts(prev =>
      prev.map(p =>
        p._id === productId ? { ...p, quantity } : p
      )
    );
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, removeProduct, updateQuantity }}>
      {children}
    </ProductContext.Provider>
  );
};

export default CartProvider;

export const useCart = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
