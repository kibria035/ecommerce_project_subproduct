
import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ShopContextProvider from './context/ShopContext.jsx'
createRoot(document.getElementById('root')).render(
  <ShopContextProvider>
    <BrowserRouter>
        <App />
      </BrowserRouter>
  </ShopContextProvider>

)


import React, { createContext, useEffect, useState } from "react";
import { products } from "../assets/data";
import { useNavigate } from 'react-router-dom'
import { toast } from "react-toastify";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const [search, setSearch] = useState("");
  const currency = "$";
  const delivery_charges = 20;
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState({});

  //Adding add to cart
  const addToCart = async (itemId, color) => {

  if(!color){
    toast.error("Please Select the color first");
    return;
  }

    let cartData = structuredClone(cartItems);
  
    if (cartData[itemId]) {
      if (cartData[itemId][color]) {
        cartData[itemId][color] += 1;
      } else {
        cartData[itemId][color] = 1;
      }
    } else {
      cartData[itemId] = {}; // Initialize itemId as an object first
      cartData[itemId][color] = 1; // Then set the color
    }
  
    setCartItems(cartData);
  };


  
  //geting total cart count

  const getCartCount = () => {
    let totalCount = 0;
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) { // use [item] not [items]
            totalCount += cartItems[items][item];
          }
        } catch (error) {
          console.error(error);
        }
      }
    }
    return totalCount;
  };
  
  //UPDATE the Quantity
  const updateQuantity = (itemId, color, quantity)=>{
    let cartData= structuredClone(cartItems)
    cartData[itemId][color] = quantity
    setCartItems(cartData)
  }
// Getting Total cart Total
const getCartAmount = () =>{
  let totalAmount = 0;
  for (const items in cartItems){
    let itemInfo = products.find((product)=>product._id === items)
    for(const item in cartItems[items]){
      try{
        if(cartItems[items] [item]>0){
          totalAmount += itemInfo.price * cartItems[items][item]
        }
      }catch(error){
        console.log(error)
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
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};


export default ShopContextProvider;









import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import ShopContextProvider from './context/ShopContext.jsx'
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ShopContextProvider>
        <App />
      </ShopContextProvider>
    </BrowserRouter>
  </React.StrictMode>
);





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




import React from 'react'
import Title from '../components/Title'

const PlaceOrder = () => {
  return (
    <div>
        <div>
             {/* container */}
             <form>
                <div>
                     {/* left Side */}
                     <div>
                     <Title
                            title1={"Delivery"}
                            title2={"Information"}
                            titleStyles={"pb-8"}
                            paraStyles={"!block"}
                        />
                        <div>
                            <input type='text' className='ring-1 ring-slate-900/15 p-1 pl-3 rounded-md bg-white outline-none w-10/122'  placeholder='Enter First name'/>
                       
                            <input type='text' className='ring-1 ring-slate-900/15 p-1 pl-3 rounded-md bg-white outline-none w-10/122'  placeholder='Enter Last name'/>
                       
                            <input type='email' className='ring-1 ring-slate-900/15 p-1 pl-3 rounded-md bg-white outline-none w-10/122'  placeholder='Enter Your Emal'/>
                        
                            <input type='text' className='ring-1 ring-slate-900/15 p-1 pl-3 rounded-md bg-white outline-none w-10/122'  placeholder='Enter Your Phone'/>
                   
                        </div>
                        <div>
                            <textarea className='ring-1 ring-slate-900/15 p-1 pl-3 rounded-md bg-white outline-none w-10/122'>enter Your Addres</textarea>
                        </div>
                     </div>
                </div>
             </form>
        </div>
    </div>
  )
}





import React from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../components/Title';

const Order = ({ order }) => {
  const navigate = useNavigate();

  if (!order) {
    return (
      <section className="max-padd-container py-10">
        <div className="text-center text-xl font-semibold text-red-500">
          No order found. Please place an order first.
        </div>
      </section>
    );
  }

  return (
    <section className="max-padd-container py-10">
      <Title title1="Order" title2="Confirmation" title1Styles="h3" paraStyles="!block" />

      <div className="flex flex-col md:flex-row gap-10 mt-8">

        {/* Left side: Order Summary */}
        <div className="w-full md:w-2/3 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="h4 mb-4 text-green-600">Thank you for your order!</h2>
            <p className="text-gray-600">Your order has been successfully placed. You will receive an email confirmation shortly.</p>

            <div className="mt-6 space-y-4">
              <div className="flexBetween">
                <h5 className="h5">Order Number:</h5>
                <p className="h5">#{order?.orderNumber}</p>
              </div>

              <div>
                <h5 className="h5 mb-2">Shipping Information:</h5>
                <p className="text-gray-600">{order?.shippingInformation?.address}</p>
                <p className="text-gray-600">{order?.shippingInformation?.city}</p>
                <p className="text-gray-600">{order?.shippingInformation?.zip}</p>
              </div>

              <div className="mt-6">
                <h5 className="h5 mb-2">Payment Method:</h5>
                <p className="text-gray-600 capitalize">{order?.paymentMethod}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side: Products and Total */}
        <div className="w-full md:w-1/3 bg-white p-6 rounded-xl shadow">
          <h4 className="h4 mb-4">Products Ordered</h4>

          <div className="space-y-4">
            {order.products?.map((product, index) => (
              <div key={index} className="flexBetween">
                <div className="flex gap-3 items-center">
                  <img
                    src={product?.image?.[0]}
                    alt="product-img"
                    className="w-16 h-16 rounded object-cover"
                  />
                  <div>
                    <h5 className="h5">{product?.name}</h5>
                    <p className="text-gray-500 text-xs">{product?.color}</p>
                    <p className="text-sm text-gray-600">
                      {order?.currency}{product?.price} x {product?.quantity}
                    </p>
                  </div>
                </div>
                <p className="font-semibold">
                  {order?.currency}{(product?.price * product?.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <hr className="my-4" />

          <div className="space-y-2">
            <div className="flexBetween">
              <p className="text-gray-600">Shipping Fee:</p>
              <p className="text-gray-900">{order?.currency}{order?.totalPrice - order.products.reduce((acc, product) => acc + (product.price * product.quantity), 0)}</p>
            </div>
            <div className="flexBetween font-semibold">
              <p>Total:</p>
              <p>{order?.currency}{order?.totalPrice.toFixed(2)}</p>
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button
              type="button"
              className="btn-secondary bg-green-500 hover:bg-green-600 text-white w-full"
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn-secondary bg-red-500 hover:bg-red-600 text-white w-full"
            >
              Continue Shopping
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Order;























import React from 'react'

const Order = () => {
  return (
    <div className='container mx-auto py-8 px-4 mg:px-16 lg:px-24'>
    <h2 className='text-2xl font-semibold mb-4'>Thank you for your order </h2>
    <p>Your  order has been successfully you will recieve an email confamermatio  </p>
   <div className='mt-6 p-4 border rounded-lg bg-slate-100'>
    <h3 className='text-lg font-semibold mb-2'>Order Summary</h3>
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
    </div>
    </div>
  )
}

export default Order





import React, { useContext } from 'react';
import { FaAngleUp, FaAngleDown } from 'react-icons/fa';
import Title from '../components/Title';
import { ShopContext } from '../context/ShopContext';

const PlaceOrder = () => {
  const {
    cartData,
    shippingInfo,
    setShippingInfo,
    billingToggle,
    setBillingToggle,
    shippingToggle,
    setShippingToggle,
    paymentToggle,
    setPaymentToggle,
    paymentMethod,
    setPaymentMethod,
    currency,
    delivery_charges,
    getCartAmount,
    totalPrice,
    navigate
  } = useContext(ShopContext);

  return (
    <section className="max-padd-container py-10">
      <Title title1="Place" title2="Order" title1Styles="h3" paraStyles="!block" />

      <div className="flex flex-col md:flex-row gap-10 mt-8">
        {/* Left Side */}
        <div className="w-full md:w-2/3 space-y-6">
          {/* Billing Information */}
          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flexBetween cursor-pointer" onClick={() => setBillingToggle(!billingToggle)}>
              <h4 className="h4 mb-2">Billing Information</h4>
              {billingToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
            {billingToggle && (
                <div className="space-y-3 p-3  bg-gray-100 rounded-lg">
                <div className="flex gap-2">
                <input type="text" className="px-3 py-2 input-field w-1/2" placeholder="Enter Name" />
                <input type="email" className="input-field w-1/2 px-3 py-2" placeholder="Enter Email" />
                </div>
                <div className="flex gap-2">
                <input type="text" className="input-field w-1/2 px-3 py-2" placeholder="Enter Phone" />
                </div>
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
               <div className="space-y-3 p-3  bg-gray-100 rounded-lg">
                 <div className="flex gap-2">
                <input
                  type="text"
                  className="w-full px-3 py-2"
                  placeholder="Enter Address"
                  value={shippingInfo.address}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                />
                </div>
                <div className="flex gap-2">
                <input
                  type="text"
                  className="input-field w-1/2 px-3 py-2"
                  placeholder="Enter City"
                  value={shippingInfo.city}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                />
                <input
                  type="text"
                  className="input-field w-1/2 px-3 py-2"
                  placeholder="Enter Zip Code"
                  value={shippingInfo.zip}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, zip: e.target.value })}
                />
                </div>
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
                  <div className="space-y-3 p-3  bg-gray-100 rounded-lg">
                    <div className="flex gap-2">
                    <input type="text" className="input-field w-1/2 px-3 py-2" placeholder="Card Number" />
                    <input type="text" className="input-field w-1/2 px-3 py-2" placeholder="Card Holder Name" />
                    </div>
                    <div className="flex gap-2">
                      <input type="text" className="input-field w-1/2 px-3 py-2" placeholder="MM/YY" />
                      <input type="text" className="input-field w-1/2 px-3 py-2" placeholder="CVV" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-1/3 bg-white p-6 rounded-xl shadow">
          <h4 className="h4 mb-4">Order Summary</h4>
{/* 
         <div className="space-y-4">
            {cartData.map((product, i) => (
              <div key={i} className="flex justify-between">
                <div className="flex gap-3 items-center">
                  <img src={product.image[0]} alt="product-img" className="w-16 h-16 rounded object-cover" />
                  <div>
                    <h5 className="h5">{product.name}</h5>
                    <p className="text-gray-500 text-xs">{product.color}</p>
                    <p className="text-sm text-gray-600">{currency}{product.price} x {product.quantity}</p>
                  </div>
                </div>
              </div> 
            ))}
          </div> */}

            <div className="space-y-4"> 
              {cartData.map((product, i) => (
                <div key={i} className="flex justify-between">
                  <div className="flex gap-3 items-center">
                  <img src={product.image[0]} alt="product-img" className="w-16 h-16 rounded object-cover" />
                    <div>
                      <h5 className="h5">{product.name}</h5>
                      <p className="text-gray-500 text-xs">{product.color}</p>
                      <p className="text-sm text-gray-600">
                        {currency}{product.price.toFixed(2)} x {product.quantity}
                      </p>
                      <p className="text-gray-900">
                        {currency}{(product.price * product.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Total Amount */}
              <div className="flex justify-between border-t pt-4 mt-4">
                <span className="font-semibold text-gray-700">Total</span>
                <span className="font-semibold text-gray-800">
                  {currency}
                  {cartData.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)}
                </span>
              </div>
            </div>







          <hr className="my-4" />

          <div className="space-y-2">
            <div className="flexBetween">
              <p className="text-gray-600">Subtotal:</p>
              <p className="text-gray-900">{currency}{getCartAmount()}</p>
            </div>
            <div className="flexBetween">
              <p className="text-gray-600">Shipping Fee:</p>
              <p className="text-gray-900">{getCartAmount() === 0 ? '0' : `${currency}${delivery_charges}`}</p>
            </div>
            <div className="flexBetween font-semibold">
              <p>Total:</p>
              <p>{currency}{totalPrice}</p>
            </div>
          </div>

          <button type="button" className="btn-secondary mt-6 w-full" onClick={() => navigate('/order')}>
            Place Order
          </button>
        </div>
      </div>
    </section>
  );
};

export default PlaceOrder;




<div className="space-y-2"> 
<div className="flex justify-between items-center">
  <p className="text-gray-600">Subtotal:</p>
  <p className="text-gray-900">{currency}{order.subtotal.toFixed(2)}</p>
</div>

<div className="flex justify-between items-center"> 
  <p className="text-gray-600">Shipping Fee:</p>
  <p className="text-gray-900">
    {currency}
    {(totalAmount >= 500 ? 0 : order.delivery_charges).toFixed(2)}
  </p>
</div>

{/* <div className="flex justify-between items-center">
  <p className="text-gray-600">Shipping Fee:</p>
  <p className="text-gray-900">{currency}{order.delivery_charges.toFixed(2)}</p> 
</div>*/}
<div className="flex justify-between items-center font-semibold">
  <p>Total:</p>
  <p>{currency}{order.total.toFixed(2)}</p>
</div> 
</div>

</div>