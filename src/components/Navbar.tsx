import { Link } from "react-router";
import { useAuth } from "../utlities/AuthContext";
import { useCart } from "../utlities/CartContext";

const Navbar = () => {
  const { authInfo, logout } = useAuth();
  const { products } = useCart();
  const totalQuantity = products.reduce((sum, p) => sum + p.quantity, 0);

  return (
    <nav className="text-[#000000] bg-[#B91C1C] shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link
          to="/"
          className="text-2xl font-bold hover:text-[#EF4444] transition-colors duration-300"
        >
          Shop
        </Link>

        <div className="flex items-center gap-4">
          {authInfo ? (
            <>
              <button
                onClick={logout}
                className="text-[#B91C1C] bg-[#000000] hover:bg-[#B91C1C] hover:text-black border border-[#B91C1C] px-4 py-2 rounded-lg shadow-sm transition duration-200"
              >
                LogOut
              </button>

              <Link
                to="/profile"
                className="flex items-center gap-2 border border-[#B91C1C] px-3 py-1 rounded-lg hover:bg-[#EF4444] hover:text-white transition duration-200"
              >
                <img
                  className="h-10 w-10 rounded-full"
                  src="https://cours-informatique-gratuit.fr/wp-content/uploads/2014/05/compte-utilisateur-1.png"
                  alt="Profile"
                />
                <span>{authInfo.name}</span>
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-[#F5F5F5] hover:bg-[#EF4444] hover:text-white border border-[#B91C1C] px-4 py-2 rounded-lg transition duration-200"
              >
                LogIn
              </Link>
              <Link
                to="/register"
                className="bg-[#F5F5F5] hover:bg-[#EF4444] hover:text-white border border-[#B91C1C] px-4 py-2 rounded-lg transition duration-200"
              >
                Register
              </Link>
            </>
          )}

          <Link
            to="/cart"
            className="relative text-red-700 bg-[#000000] hover:bg-[#B91C1C] hover:text-black border border-[#B91C1C] px-4 py-2 rounded-lg transition duration-200"
          >
            Cart
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#EF4444] text-white w-6 h-6 text-center rounded-full text-sm font-bold">
                {totalQuantity}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
