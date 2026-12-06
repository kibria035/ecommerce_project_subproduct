import React, { useContext, useEffect, useState } from 'react';
import Search from '../components/Search';
import { ShopContext } from '../context/ShopContext';
import Item from '../components/Item';
import Breadcrums from '../components/Breadcrums';

const Collection = () => {
  const { products, search } = useContext(ShopContext);

  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relevant');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  const toggleFilter = (value, setState) => {
    setState((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const applyFilter = () => {
    let filtered = [...products];

    if (search) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.length) {
      filtered = filtered.filter((product) =>
        category.includes(product.category)
      );
    }

    if (subCategory.length) {
      filtered = filtered.filter(
        (product) =>
          product.subCategory && subCategory.includes(product.subCategory)
      );
    }

    return filtered;
  };

  const applySorting = (productList) => {
    switch (sortType) {
      case 'low':
        return [...productList].sort((a, b) => a.price - b.price);
      case 'high':
        return [...productList].sort((a, b) => b.price - a.price);
      default:
        return productList;
    }
  };

  useEffect(() => {
    const filtered = applyFilter();
    const sorted = applySorting(filtered);
    setFilteredProducts(sorted);
    setCurrentPage(1);
  }, [category, subCategory, sortType, products, search]);

  const getPaginatedProducts = () => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredProducts.slice(startIndex, endIndex);
  };

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  return (
    <div className="max-padd-container !px-0">
         <Breadcrums
  paths={[
    { name: "Collection", link: "/collection" }
  ]}/>
      <div className="flex flex-col sm:flex-row gap-8 mb-16">
        {/* Filter Sidebar */}
        <div className="min-w-72 bg-primary p-4 pt-8 pl-6 lg:pl-12">
          <Search />

          <div className="pl-5 py-3 mt-4 bg-white rounded-xl">
            <h5 className="h5 mb-4">Categories</h5>
            <div className="flex flex-col gap-2 text-sm font-light">
              {[
                'Kids',
                'Women',
                'Men',
                'Headphones',
                'Cameras',
                'Mobiles',
                'Speakers',
                'Mouse',
                'Watches',
               
              ].map((cat) => (
                <label key={cat} className="flex gap-2 medium-14 text-gray-30">
                  <input
                    onClick={(e) => toggleFilter(e.target.value, setCategory)}
                    className="w-3"
                    type="checkbox"
                    value={cat}
                  />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          <div className="pl-5 py-3 mt-4 bg-white rounded-xl">
            <h5 className="h5 mb-4">Types</h5>
            <div className="flex flex-col gap-2 text-sm font-light">
              {['Topwear', 'Bottomwear', 'Winterwear'].map((subCat) => (
                <label key={subCat} className="flex gap-2 medium-14 text-gray-30">
                  <input
                    onClick={(e) => toggleFilter(e.target.value, setSubCategory)}
                    className="w-3"
                    type="checkbox"
                    value={subCat}
                  />
                  {subCat}
                </label>
              ))}
            </div>
          </div>

          <div className="px-4 py-3 mt-6 bg-white rounded-xl">
            <h5>Sort By</h5>
            <select
              onChange={(e) => setSortType(e.target.value)}
              className="border border-slate-900/5 outline-none text-gray-30 medium-14 h-8 w-full rounded px-2"
            >
              <option value="relevant">Relevant</option>
              <option value="low">Low</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        {/* Main Product Display */}
        <div className="pr-5 rounded-l-xl">
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 lg:grid-cols-4 gap-4 gap-y-6">
            {getPaginatedProducts().length > 0 ? (
              getPaginatedProducts().map((product) => (
                <Item key={product._id} product={product} />
              ))
            ) : (
              <p>No products found for selected filters.</p>
            )}
          </div>

          {/* Pagination */}
          <div className="flexCenter flex-wrap gap-4 mt-14 mb-10">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className={`btn-secondary !py-1 !px-3 ${
                currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={`btn-light !py-1 !px-3 ${
                  currentPage === index + 1 ? '!bg-tertiary text-white' : ''
                }`}
              >
                {index + 1}
              </button>
            ))}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className={`btn-secondary !py-1 !px-3 ${
                currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collection;
