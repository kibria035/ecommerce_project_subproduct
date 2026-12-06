import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Collection from './pages/Collection';
import Blog from './pages/Blog';
import SingleBlogs from './pages/SingleBlogs';
import About from './pages/About';
import Product from './pages/Product';
import CategoryProduct from './pages/CategoryProduct';
import Cart from './pages/Cart';
import Login from './pages/Login';
import PlaceOrder from './pages/PlaceOrder';
import Order from './pages/Order';
import Contact from './pages/Contact';

export default function App() {
  return (
    <main className='overflow-hidden text-tertiary'>
      <ToastContainer />
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/blog' element={<Blog />} />
          <Route path='/blog/:id' element={<SingleBlogs />} />
        <Route path='/about' element={<About />} />
        <Route path='/category/:category' element={<CategoryProduct />}></Route>
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/place-order' element={<PlaceOrder />} />
        <Route path='/order' element={<Order />} />
        <Route path='/login' element={<Login />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      <Footer />
    </main>
  );
}
