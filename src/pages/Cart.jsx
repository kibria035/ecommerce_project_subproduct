import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { FaMinus, FaPlus, FaRegWindowClose } from 'react-icons/fa';
import CartTotal from '../components/CartTotal';

const Cart = () => {
  const { navigate, products, currency, cartItems, getCartCount, updateQuantity } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      const initialQuantities = {};

      for (const productId in cartItems) {
        for (const color in cartItems[productId]) {
          for (const size in cartItems[productId][color]) {
            const quantity = cartItems[productId][color][size];
            if (quantity > 0) {
              tempData.push({
                _id: productId,
                color,
                size,
                quantity,
              });
              const key = `${productId} - ${color}.${size}`;
              initialQuantities[key] = quantity;
            }
          }
        }
      }

      setCartData(tempData);
      setQuantities(initialQuantities);
    }
  }, [cartItems, products]);

  const increment = (id, color, size) => {
    const key = `${id} - ${color}.${size}`;
    const newValue = (quantities[key] || 0) + 1;
    setQuantities((prev) => ({ ...prev, [key]: newValue }));
    updateQuantity(id, color, size, newValue);
  };

  const decrement = (id, color, size) => {
    const key = `${id} - ${color}.${size}`;
    if (quantities[key] > 1) {
      const newValue = quantities[key] - 1;
      setQuantities((prev) => ({ ...prev, [key]: newValue }));
      updateQuantity(id, color, size, newValue);
    }
  };

  return (
    <section>
      <div className="bg-primary mb-16">
        <div className="max-padd-container py-10">
          <div className="flexStart gap-x-4">
            <Title title1="Cart" title2="List" title1Styles="h3" />
            <h5 className="h-5 text-graay-30 relative bottom-1.5">({getCartCount()}) Items</h5>
          </div>

          {/* Cart Items */}
          <div className="mt-6">
            {cartData.map((item, i) => {
              const productData = products.find((product) => product._id === item._id);
              const key = `${item._id} - ${item.color}.${item.size}`;
              const quantity = quantities[key] || 1;

              return (
                <div key={i} className="bg-white p-2 mb-3 rounded-xl">
                  <div className="flex items-center gap-x-3">
                    <div className="flex items-center gap-6">
                      <img src={productData.image[0]} alt="productImg" className="w-28 sm:w-24 rounded-xl" />
                    </div>
                    <div className="flex flex-col w-full">
                      <div className="flexBetween">
                        <h5 className="h5 !my-0 line-clamp-1">{productData.name}</h5>
                        <FaRegWindowClose
                          onClick={() => updateQuantity(item._id, item.color, item.size, 0)}
                          className="cursor-pointer text-secondary"
                        />
                      </div>
                      <p className="bild-14 my-0.5">Color: {item.color} | Size: {item.size}</p>
                      <div className="flexBetween">
                        <div className="flex mt-2 items-center ring-1 ring-slate-900/5 rounded-full overflow-hidden bg-primary">
                          <button
                            onClick={() => decrement(item._id, item.color, item.size)}
                            className="p-1.5 bg-white text-secondary rounded-full shadow-md"
                          >
                            <FaMinus className="text-xs" />
                          </button>
                          <p className="px-2">{quantity}</p>
                          <button
                            onClick={() => increment(item._id, item.color, item.size)}
                            className="p-1.5 bg-white text-secondary rounded-full shadow-md"
                          >
                            <FaPlus className="text-xs" />
                          </button>
                        </div>
                        <h4 className="h4">{currency}{productData.price.toFixed(2)}</h4>
                        <p className="text-gray-900">
                          {currency}{(productData.price * quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Total Amount */}
            <div className="flex justify-between mt-6 border-t pt-4">
              <span className="font-semibold text-gray-700">Total Amount</span>
              <span className="font-semibold text-gray-800">
                {currency}
                {cartData.reduce((total, item) => {
                  const productData = products.find((product) => product._id === item._id);
                  const key = `${item._id} - ${item.color}.${item.size}`;
                  const quantity = quantities[key] || 1;
                  return total + productData.price * quantity;
                }, 0).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Checkout */}
          <div className="flex my-20">
            <div className="w-full sm:w-[450px]">
              <CartTotal />
              <button onClick={() => navigate('/place-order')} className="btn-secondary mt-2">
                Proceed to CheckOut
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;
