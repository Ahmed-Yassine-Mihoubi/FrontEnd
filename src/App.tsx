import { Route, Routes } from 'react-router';
import './App.css';
import Login from './pages/Login';
import Shop from './pages/Shop';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import CartProvider from './utlities/CartContext'; // <-- importer le provider

function App() {
  return (
    <CartProvider>
      <Routes>
        <Route index element={<Shop />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/cart' element={<Cart />} />
      </Routes>
    </CartProvider>
  );
}

export default App;
