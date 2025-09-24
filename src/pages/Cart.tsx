import { useCart } from '../utlities/CartContext';
import Navbar from '../components/Navbar';
import { useState, useEffect } from 'react';

const Cart = () => {
  const { products, removeProduct, updateQuantity } = useCart();
  const [invoice, setInvoice] = useState<{ date: string; items: typeof products; total: number } | null>(null);

  // Charger facture depuis localStorage
  useEffect(() => {
    const storedInvoice = localStorage.getItem('invoice');
    if (storedInvoice) setInvoice(JSON.parse(storedInvoice));
  }, []);

  // Sauvegarder facture
  useEffect(() => {
    if (invoice) localStorage.setItem('invoice', JSON.stringify(invoice));
  }, [invoice]);

  const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

  const handleConfirm = () => {
    if (products.length === 0) return alert("Le panier est vide !");
    const date = new Date().toLocaleString();
    const newInvoice = { date, items: products, total };
    setInvoice(newInvoice);
    alert('Achat confirmé !');
  };

  return (
    <div className="bg-[#1A1A1A] min-h-screen text-[#F5F5F5] flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto p-6 flex flex-col gap-6 flex-1">
        <h2 className="text-4xl font-bold text-[#EF4444]">Your Cart</h2>

        {products.length === 0 ? (
          <p className="text-xl">Your cart is empty.</p>
        ) : (
          <div className="flex flex-col gap-6">
            {products.map(product => (
              <div key={product._id} className="flex flex-col md:flex-row justify-between items-center bg-[#2C2C2C] p-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 gap-4">
                <img
                  src={product.imgURL}
                  alt={product.title}
                  className="w-full md:w-32 h-32 object-cover rounded-xl"
                />
                <div className="flex-1 flex flex-col md:flex-row justify-between items-center w-full gap-4">
                  <div>
                    <h3 className="text-xl font-semibold">{product.title}</h3>
                    <p className="text-[#EF4444] font-bold">${product.price} each</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      min={1}
                      value={product.quantity}
                      onChange={(e) => updateQuantity(product._id, parseInt(e.target.value))}
                      className="w-16 text-center rounded border border-gray-500 bg-[#1A1A1A] text-[#F5F5F5] px-2 py-1"
                    />
                    <span className="font-semibold">Total: ${product.price * product.quantity}</span>
                    <button
                      onClick={() => removeProduct(product._id)}
                      className="bg-red-600 hover:bg-red-800 text-white px-3 py-1 rounded-lg shadow-sm hover:shadow-md transition duration-200"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center text-2xl font-bold mt-4">
              <span>Total:</span>
              <span className="text-[#EF4444]">${total}</span>
            </div>

            <button
              onClick={handleConfirm}
              className="bg-[#EF4444] hover:bg-[#B91C1C] text-white py-2 px-6 rounded-lg font-semibold shadow-sm hover:shadow-md transition duration-200 self-start"
            >
              Confirmer l'achat
            </button>

            {invoice && (
              <div className="mt-6 p-4 border rounded-2xl shadow-md bg-[#2C2C2C]">
                <h3 className="text-2xl font-bold text-[#EF4444] mb-2">Facture</h3>
                <p className="mb-2">Date de l'achat : {invoice.date}</p>
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-500">
                      <th className="py-2 px-3">Produit</th>
                      <th className="py-2 px-3">Prix unitaire</th>
                      <th className="py-2 px-3">Quantité</th>
                      <th className="py-2 px-3">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.items.map(item => (
                      <tr key={item._id} className="border-b border-gray-700">
                        <td className="py-2 px-3">{item.title}</td>
                        <td className="py-2 px-3">${item.price}</td>
                        <td className="py-2 px-3">{item.quantity}</td>
                        <td className="py-2 px-3">${item.price * item.quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="font-bold border-t border-gray-500">
                      <td colSpan={3} className="py-2 px-3">Total</td>
                      <td className="py-2 px-3 text-[#EF4444]">${invoice.total}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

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

export default Cart;
