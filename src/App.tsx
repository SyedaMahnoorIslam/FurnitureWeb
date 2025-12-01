import React from 'react';
import './App.css';
import Home from './pages/home';
import Shop from './pages/shop';
import MyAccount from './pages/my-account';
import Contact from './pages/contact';
import CheckOut from './pages/checkout';
import Cart from './pages/cart';
import SingleProduct from './pages/single-product';
import Blog from './pages/blog';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/singleProduct" element={<SingleProduct />} />
        <Route path="/myAccount" element={<MyAccount />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<Blog />} />




      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
