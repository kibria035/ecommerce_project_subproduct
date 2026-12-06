import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const Category = () => {
  const navigate = useNavigate();
  const { products } = useContext(ShopContext);

  // Extract unique categories
  const getUniqueCategory = (items, property) => {
    const values = items?.map((item) => item[property]);
    return [...new Set(values)];
  };

  const categoryOnlyData = getUniqueCategory(products, 'category');

  return (
     <section className="max-padd-container mt-4">
    <div className="bg-[#101829]">
      <div className="max-w-7xl mx-auto flex flex-wrap gap-4 items-center justify-center md:justify-around py-7 px-4">
        {categoryOnlyData?.map((item, index) => (
          <button
            key={index}
            onClick={() => navigate(`/category/${item}`)}
            className="uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-1 rounded-md cursor-pointer"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
    </section>
  );
};

export default Category;
