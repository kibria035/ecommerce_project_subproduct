import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductListView = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto p-4">
          <div className="bg-gray-100 p-4 rounded-md flex flex-col sm:flex-row items-center sm:items-start gap-6">

          <img
          src={product.image}
          alt={product.title}
          className=" w-full h-36 sm:w-44 sm:h-44 md:w-60 md:h-60 object-cover rounded-md cursor-pointer"
          to={`/product/${product._id}`}
        />

        <div className="text-center sm:text-left space-y-2 flex-1">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold line-clamp-2 hover:text-red-500 transition">
            {product.title}
          </h2>
          <p className="text-gray-800 font-bold text-lg sm:text-xl">
            ${product.price}{' '}
            <span className="text-green-600 text-sm">({product.discount}% off)</span>
          </p>
          <p className="text-sm text-gray-600">
            FREE delivery <span className="font-semibold">Fri, 18 Apr</span><br />
            Or fastest delivery <span className="font-semibold">Tomorrow, 17 Apr</span>
          </p>
          <button
            onClick={() => navigate(`/product/${product._id}`)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md mt-2"
          >
            View Details
          </button>
        </div>
        </div>
      </div>
   
  );
};

export default ProductListView;


