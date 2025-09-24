import type { ProductType } from "../types/productType";
import { useCart } from "../utlities/CartContext";

const Product = ({ product }: { product: ProductType }) => {
  const { addProduct } = useCart();

  const handleAddToCart = () => {
    addProduct(product);
    alert("Product added to the cart successfully!");
  };

  return (
    <div className="bg-[#2C2C2C] text-[#F5F5F5] rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col">
      <img
        src={product.imgURL}
        alt={product.title}
        className="w-full h-64 object-cover"
      />
      <div className="p-4 flex flex-col gap-2">
        <h2 className="text-xl font-bold">{product.title}</h2>
        <p className="text-[#EF4444] font-semibold text-lg">${product.price}</p>
        <p className="text-gray-400">Stock: {product.stock}</p>
        <p className="text-gray-400">Rating: {product.rating}</p>
        <p className="text-gray-500 text-sm">Category: {product.category}</p>
        <p className="text-gray-500 text-sm">{product.desription}</p>
        <button
          onClick={handleAddToCart}
          className="mt-3 bg-[#EF4444] hover:bg-[#B91C1C] text-white py-2 px-4 rounded-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default Product;
