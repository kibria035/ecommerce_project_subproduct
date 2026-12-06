import React from 'react'

import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Collection from './pages/Collection'
import Blog from './pages/Blog'
import { Route, Routes } from 'react-router-dom'
import Product from './pages/Product'
import { ToastContainer } from 'react-toastify';
import Cart from './pages/Cart'
import Login from './pages/Login'
import PlaceOrder from './pages/PlaceOrder'
import Order from './pages/Order'


export default function App() {
 
  return (
   <main className='overflow-hidden text-tertiary'>
    <ToastContainer />
    <Header/>
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/collection' element={<Collection />}/>
      <Route path='/blog' element={<Blog />}/>
      <Route path='/product/:productId' element={<Product />}/>
      <Route path='/cart' element={<Cart />}/>
      <Route path='/place-order' element={<PlaceOrder />}/>
      <Route path="/order" element={<Order />} />
      <Route path='/login' element={<Login />}/>
    </Routes>
    <Footer/>
   </main>
  )
}





import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { products } from "../assets/data";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const [search, setSearch] = useState("");
  const [cartItems, setCartItems] = useState({});
  const navigate = useNavigate();

  const currency = "$";
  const delivery_charges = 20;
  const [billingToggle, setBillingToggle] = useState(true);
  const [shippingToggle, setShippingToggle] = useState(false);
  const [paymentToggle, setPaymentToggle] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [shippingInfo, setShippingInfo] = useState({
    address: '',
    city: '',
    zip: '',
  });
  const navigate = useNavigate();

  const cartData = products.filter(product => {
    const productCart = cartItems[product._id];
    return productCart && Object.values(productCart).some(qty => qty > 0);
  }).map(product => {
    const variants = cartItems[product._id];
    return Object.keys(variants).map(color => ({
      ...product,
      color,
      quantity: variants[color]
    })).filter(item => item.quantity > 0);
  }).flat();

  const totalPrice = getCartAmount() + (getCartAmount() === 0 ? 0 : delivery_charges);

  const handleOrder = () => {
    const newOrder = {
      products: cartData,
      orderNumber: Math.floor(1000000 + Math.random() * 9000000), // Random 7-digit order number
      shippingInformation: shippingInfo,
      totalPrice: totalPrice,
      paymentMethod: paymentMethod,
    };
    setOrder(newOrder);
    navigate('/order');
  };

  // Add to Cart
  const addToCart = (itemId, color) => {
    if (!color) {
      toast.error("Please select a color first.");
      return;
    }

    const cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      if (cartData[itemId][color]) {
        cartData[itemId][color] += 1;
      } else {
        cartData[itemId][color] = 1;
      }
    } else {
      cartData[itemId] = { [color]: 1 };
    }

    setCartItems(cartData);
  };

  // Get Total Cart Count
  const getCartCount = () => {
    let totalCount = 0;
    for (const itemId in cartItems) {
      for (const color in cartItems[itemId]) {
        try {
          if (cartItems[itemId][color] > 0) {
            totalCount += cartItems[itemId][color];
          }
        } catch (error) {
          console.error(error);
        }
      }
    }
    return totalCount;
  };

  // Update Quantity
  const updateQuantity = (itemId, color, quantity) => {
    const cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId][color] = quantity;
      setCartItems(cartData);
    }
  };

  // Get Cart Amount
  const getCartAmount = () => {
    let totalAmount = 0;
    for (const itemId in cartItems) {
      const itemInfo = products.find(product => product._id === itemId);
      if (!itemInfo) continue; // Safety check
      for (const color in cartItems[itemId]) {
        try {
          if (cartItems[itemId][color] > 0) {
            totalAmount += itemInfo.price * cartItems[itemId][color];
          }
        } catch (error) {
          console.error(error);
        }
      }
    }
    return totalAmount;
  };

  useEffect(() => {
    // console.log(cartItems);
  }, [cartItems]);

  const value = {
    navigate,
    products,
    search,
    setSearch,
    currency,
    delivery_charges,
    cartItems,
    setCartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
import React, { useState, useContext } from 'react';
import { FaAngleUp, FaAngleDown } from 'react-icons/fa';
import Title from '../components/Title';
import { ShopContext } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';

const PlaceOrder = ({ setOrder }) => {
  const { cartItems, products, currency, delivery_charges, getCartAmount } = useContext(ShopContext);
 
  return (
    <section className="max-padd-container py-10">
      <Title title1="Place" title2="Order" title1Styles="h3" paraStyles="!block" />

      <div className="flex flex-col md:flex-row gap-10 mt-8">

        {/* Left side */}
        <div className="w-full md:w-2/3 space-y-6">
          {/* Billing Information */}
          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flexBetween cursor-pointer" onClick={() => setBillingToggle(!billingToggle)}>
              <h4 className="h4 mb-2">Billing Information</h4>
              {billingToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
            {billingToggle && (
              <div className="space-y-4 mt-4">
                <input type="text" className="input-field" placeholder="Enter Name" />
                <input type="email" className="input-field" placeholder="Enter Email" />
                <input type="text" className="input-field" placeholder="Enter Phone" />
              </div>
            )}
          </div>

          {/* Shipping Information */}
          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flexBetween cursor-pointer" onClick={() => setShippingToggle(!shippingToggle)}>
              <h4 className="h4 mb-2">Shipping Information</h4>
              {shippingToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
            {shippingToggle && (
              <div className="space-y-4 mt-4">
                <input
                  type="text"
                  className="input-field"
                  placeholder="Enter Address"
                  onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                />
                <input
                  type="text"
                  className="input-field"
                  placeholder="Enter City"
                  onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                />
                <input
                  type="text"
                  className="input-field"
                  placeholder="Enter Zip Code"
                  onChange={(e) => setShippingInfo({ ...shippingInfo, zip: e.target.value })}
                />
              </div>
            )}
          </div>

          {/* Payment Information */}
          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flexBetween cursor-pointer" onClick={() => setPaymentToggle(!paymentToggle)}>
              <h4 className="h4 mb-2">Payment Method</h4>
              {paymentToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
            {paymentToggle && (
              <div className="space-y-4 mt-4">
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />
                  <label className="ml-2 text-gray-600">Cash on Delivery</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />
                  <label className="ml-2 text-gray-600">Debit Card</label>
                </div>

                {paymentMethod === "card" && (
                  <div className="space-y-3 p-3 bg-gray-100 rounded-lg">
                    <input type="text" className="input-field" placeholder="Card Number" />
                    <input type="text" className="input-field" placeholder="Card Holder Name" />
                    <div className="flex gap-2">
                      <input type="text" className="input-field w-1/2" placeholder="MM/YY" />
                      <input type="text" className="input-field w-1/2" placeholder="CVV" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right side */}
        <div className="w-full md:w-1/3 bg-white p-6 rounded-xl shadow">
          <h4 className="h4 mb-4">Order Summary</h4>

          <div className="space-y-4">
            {cartData.map((product, i) => (
              <div key={i} className="flex justify-between">
                <div className="flex gap-3 items-center">
                  <img src={product.image[0]} alt="product-img" className="w-16 h-16 rounded object-cover" />
                  <div>
                    <h5 className="h5">{product.name}</h5>
                    <p className="text-gray-500 text-xs">{product.color}</p>
                    <p className="text-sm text-gray-600">
                      {currency}{product.price} x {product.quantity}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <hr className="my-4" />

          <div className="space-y-2">
            <div className="flexBetween">
              <p className="text-gray-600">Subtotal:</p>
              <p className="text-gray-900">{currency}{getCartAmount()}</p>
            </div>
            <div className="flexBetween">
              <p className="text-gray-600">Shipping Fee:</p>
              <p className="text-gray-900">{getCartAmount() === 0 ? "0" : `${currency}${delivery_charges}`}</p>
            </div>
            <div className="flexBetween font-semibold">
              <p>Total:</p>
              <p>{currency}{totalPrice}</p>
            </div>
          </div>

          <button
            type="button"
            className="btn-secondary mt-6 w-full"
            onClick={()=>navigate('/order')}
          >
            Place Order
          </button>
        </div>

      </div>
    </section>
  );
};

export default PlaceOrder;
