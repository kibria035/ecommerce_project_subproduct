import React, { useEffect, useState, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import Loading from '../assets/Loading4.webm';
import { ChevronLeft } from 'lucide-react';
import ProductListView from '../components/ProductListView';
import Breadcrums from '../components/Breadcrums';

const CategoryProduct = () => {
  const { products } = useContext(ShopContext); // access products from context
  const [searchData, setSearchData] = useState([]);
  const { category } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (products.length > 0 && category) {
      const filtered = products.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase()
      );
      setSearchData(filtered);
    }
    window.scrollTo(0, 0);
  }, [products, category]);

  return (
    <div className="max-w-6xl mx-auto px-4 mt-20 mb-10">
      <button
        onClick={() => navigate('/')}
        className="bg-gray-800 text-white px-4 py-2 rounded-md flex items-center gap-2 mb-5"
      >
        <ChevronLeft size={18} /> Back
      </button>
       <Breadcrums
  paths={[
    { name: "Collection", link: "/collection" }
  ]}/>

      {searchData.length > 0 ? (
        <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          {searchData.map((product) => (
            <ProductListView key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center h-[400px]">
          <video muted autoPlay loop className="w-32">
            <source src={Loading} type="video/webm" />
          </video>
        </div>
      )}
    </div>
  );
};

export default CategoryProduct;
