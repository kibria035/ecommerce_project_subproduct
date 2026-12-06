import React, { createContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { products } from '../assets/data';

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  const [search, setSearch] = useState('');
  const [cartItems, setCartItems] = useState({});
  const [billingToggle, setBillingToggle] = useState(true);
  const [shippingToggle, setShippingToggle] = useState(false);
  const [paymentToggle, setPaymentToggle] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [shippingInfo, setShippingInfo] = useState({ address: '', city: '', zip: '' });
  const [order, setOrder] = useState(null);

  const navigate = useNavigate();

  const currency = '$';
  const delivery_charges = 20;

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const itemId in cartItems) {
      const itemInfo = products.find(product => product._id === itemId);
      if (!itemInfo) continue;
      for (const color in cartItems[itemId]) {
        for (const size in cartItems[itemId][color]) {
          const quantity = cartItems[itemId][color][size];
          totalAmount += itemInfo.price * quantity;
        }
      }
    }
    return totalAmount;
  };

  const cartData = products.flatMap(product => {
    const variants = cartItems[product._id];
    if (!variants) return [];
    return Object.entries(variants).flatMap(([color, sizes]) => {
      return Object.entries(sizes).map(([size, quantity]) => ({
        ...product,
        color,
        size,
        quantity
      }));
    }).filter(item => item.quantity > 0);
  });

  const totalPrice = getCartAmount() + (getCartAmount() === 0 ? 0 : delivery_charges);

  const addToCart = (itemId, color, size) => {
    if (!color || !size) {
      toast.error('Please select both color and size.');
      return;
    }

    const updatedCart = { ...cartItems };
    if (!updatedCart[itemId]) updatedCart[itemId] = {};
    if (!updatedCart[itemId][color]) updatedCart[itemId][color] = {};
    updatedCart[itemId][color][size] = (updatedCart[itemId][color][size] || 0) + 1;

    setCartItems(updatedCart);
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const itemId in cartItems) {
      for (const color in cartItems[itemId]) {
        for (const size in cartItems[itemId][color]) {
          totalCount += cartItems[itemId][color][size];
        }
      }
    }
    return totalCount;
  };

  const updateQuantity = (itemId, color, size, quantity) => {
    const updatedCart = { ...cartItems };
    if (!updatedCart[itemId]) return;
    if (!updatedCart[itemId][color]) return;

    updatedCart[itemId][color][size] = quantity;

    // Remove zero quantity items to keep the cart clean
    if (quantity === 0) {
      delete updatedCart[itemId][color][size];
      if (Object.keys(updatedCart[itemId][color]).length === 0) {
        delete updatedCart[itemId][color];
      }
      if (Object.keys(updatedCart[itemId]).length === 0) {
        delete updatedCart[itemId];
      }
    }

    setCartItems(updatedCart);
  };

  const placeOrder = () => {
    const newOrder = {
      orderNumber: Math.floor(Math.random() * 1000000),
      paymentMethod,
      shippingInformation: shippingInfo,
      products: cartData,
      totalPrice,
    };
    setOrder(newOrder);
    setCartItems({}); // Clear cart
    navigate('/order');
  };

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
    billingToggle,
    setBillingToggle,
    shippingToggle,
    setShippingToggle,
    paymentToggle,
    setPaymentToggle,
    paymentMethod,
    setPaymentMethod,
    shippingInfo,
    setShippingInfo,
    cartData,
    totalPrice,
    order,
    placeOrder,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;


