import React, { useContext, useState } from 'react';
import { FaAngleUp, FaAngleDown } from 'react-icons/fa';
import Title from '../components/Title';
import { ShopContext } from '../context/ShopContext';
import { Navigate, useNavigate } from 'react-router-dom';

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
    placeOrder,
  } = useContext(ShopContext);

    const navigate = useNavigate();

  const [billingInfo, setBillingInfo] = useState({
    name: '',
    email: '',
    phone: '',
  });

  return (
    <section className="max-padd-container py-10">
      <Title title1="Place" title2="Order" title1Styles="h3" paraStyles="!block" />

      <div className="flex flex-col md:flex-row gap-10 mt-8">
        {/* Left Section */}
        <div className="w-full md:w-2/3 space-y-6">
          {/* Billing Info */}
          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flexBetween cursor-pointer" onClick={() => setBillingToggle(!billingToggle)}>
              <h4 className="h4 mb-2">Billing Information</h4>
              {billingToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
            {billingToggle && (
              <div className="space-y-3 p-3 bg-gray-100 rounded-lg">
                <div className="flex gap-2">
                  <input
                    type="text"
                    className="w-1/2 px-3 py-2 border rounded"
                    placeholder="Enter Name"
                    value={billingInfo.name}
                    onChange={(e) => setBillingInfo({ ...billingInfo, name: e.target.value })}
                  />
                  <input
                    type="email"
                    className="w-1/2 px-3 py-2 border rounded"
                    placeholder="Enter Email"
                    value={billingInfo.email}
                    onChange={(e) => setBillingInfo({ ...billingInfo, email: e.target.value })}
                  />
                </div>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Enter Phone"
                  value={billingInfo.phone}
                  onChange={(e) => setBillingInfo({ ...billingInfo, phone: e.target.value })}
                />
              </div>
            )}
          </div>

          {/* Shipping Info */}
          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flexBetween cursor-pointer" onClick={() => setShippingToggle(!shippingToggle)}>
              <h4 className="h4 mb-2">Shipping Information</h4>
              {shippingToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
            {shippingToggle && (
              <div className="space-y-3 p-3 bg-gray-100 rounded-lg">
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Enter Address"
                  value={shippingInfo.address}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    className="w-1/2 px-3 py-2 border rounded"
                    placeholder="Enter City"
                    value={shippingInfo.city}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                  />
                  <input
                    type="text"
                    className="w-1/2 px-3 py-2 border rounded"
                    placeholder="Enter Zip Code"
                    value={shippingInfo.zip}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, zip: e.target.value })}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Payment Info */}
          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flexBetween cursor-pointer" onClick={() => setPaymentToggle(!paymentToggle)}>
              <h4 className="h4 mb-2">Payment Method</h4>
              {paymentToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
            {paymentToggle && (
              <div className="space-y-4 mt-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />
                  <span className="ml-2 text-gray-600">Cash on Delivery</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />
                  <span className="ml-2 text-gray-600">Debit Card</span>
                </label>

                {paymentMethod === "card" && (
                  <div className="space-y-3 p-3 bg-gray-100 rounded-lg">
                    <div className="flex gap-2">
                      <input type="text" className="w-1/2 px-3 py-2 border rounded" placeholder="Card Number" />
                      <input type="text" className="w-1/2 px-3 py-2 border rounded" placeholder="Card Holder Name" />
                    </div>
                    <div className="flex gap-2">
                      <input type="text" className="w-1/2 px-3 py-2 border rounded" placeholder="MM/YY" />
                      <input type="text" className="w-1/2 px-3 py-2 border rounded" placeholder="CVV" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Section - Order Summary */}
        <div className="w-full md:w-1/3 bg-white p-6 rounded-xl shadow">
          <h4 className="h4 mb-4">Order Summary</h4>

          <div className="space-y-4">
            {cartData.map((product, i) => (
              <div key={i} className="flex justify-between">
                <div className="flex gap-3 items-center">
                  <img src={product.image?.[0]} alt={product.name} className="w-16 h-16 rounded object-cover" />
                  <div>
                    <h5 className="h5">{product.name}</h5>
                   <div className='flex gap-2 justify-between items-center'>
                     <p className="text-gray-500 text-xl">{product.color}</p>
                    <p className="text-gray-500 text-xl">{product.size}</p>
                    <p className="text-sm text-gray-600">
                      {currency}{product.price.toFixed(2)} x {product.quantity}
                    </p>
                  =
                    <p className="text-gray-900 font-semibold ">
                      {currency}{(product.price * product.quantity).toFixed(2)}
                    </p>
                     </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-between border-t pt-4 mt-4">
              <span className="font-semibold text-gray-700">Total</span>
              <span className="font-semibold text-gray-800">
                {currency}{cartData.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)}
              </span>
            </div>

            <hr className="my-4" />

            <div className="space-y-2">
              <div className="flexBetween">
                <p className="text-gray-600">Subtotal:</p>
                <p className="text-gray-900">{currency}{getCartAmount().toFixed(2)}</p>
              </div>
              <div className="flexBetween">
                <p className="text-gray-600">Shipping Fee:</p>
                <p className="text-gray-900">
                  {currency}{(getCartAmount() >= 500 ? 0 : delivery_charges).toFixed(2)}
                </p>
              </div>
              <div className="flexBetween font-semibold">
                <p>Total:</p>
                <p>{currency}{totalPrice.toFixed(2)}</p>
              </div>
            </div>

           <button
      type="button"
      className="mt-2 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 md:py-3 md:px-6 rounded-lg transition duration-300"
      onClick={() => navigate('/order')}  
    >
      Place Order
    </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlaceOrder;

