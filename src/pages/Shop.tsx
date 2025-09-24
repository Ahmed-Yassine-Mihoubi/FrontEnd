import Navbar from '../components/Navbar';
import { useEffect, useState } from 'react';
import type { ProductType } from '../types/productType';
import Product from '../components/Product';
import { getProducts } from '../services/productServices';
import { useCart } from '../utlities/CartContext';

const Shop = () => {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const { addProduct } = useCart();

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts({});
        setProducts(data);
      } catch (err) {
        console.error(err);
        setErr('Error fetching products');
      }
    }
    fetchProducts();
  }, []);

  if (err) return <div className="bg-red-700 text-white text-2xl p-4">{err}</div>;

  return (
    <div className="bg-[#1A1A1A] min-h-screen text-[#F5F5F5] flex flex-col">
      <Navbar />

      <main className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 flex-1">
        {products.map(product => (
          <Product
            key={product._id}
            product={product}
            onAdd={() => addProduct(product)}
          />
        ))}
      </main>

      <footer className="bg-[#1A1A1A] text-[#F5F5F5] p-6 mt-auto shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2025 ShopApp. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#EF4444] transition-colors">Facebook</a>
            <a href="#" className="hover:text-[#EF4444] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#EF4444] transition-colors">Twitter</a>
            <a href="#" className="hover:text-[#EF4444] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Shop;
