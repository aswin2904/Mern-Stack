
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Products from './pages/Products';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import AdminProduct from './pages/AdminProduct';
import Navbar from './components/Navbar';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/admin" element={<AdminProduct />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
