import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import ProductDescription from "../components/ProductDescription";
import ProductFeatures from "../components/ProductFeatures";
import RelatedProducts from "../components/RelatedProducts";
import Breadcrums from "../components/Breadcrums";

import {
  FaHeartPulse,
  FaStar,
  FaStarHalfStroke,
  FaTruckFast,
} from "react-icons/fa6";
import { FaCheck } from "react-icons/fa";
import { TbShoppingBagPlus } from "react-icons/tb";

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [product, setProduct] = useState(null);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");

  useEffect(() => {
    const selectedProduct = products.find((item) => item._id === productId);
    if (selectedProduct) {
      setProduct(selectedProduct);
      setImage(selectedProduct.image[0]);
    }
  }, [productId, products]);

  if (!product) {
    return <div>...Loading</div>;
  }

  return (
    <div className="max-padd-container">
      <Breadcrums
          paths={[
            { name: "Product", link: "/product" }
          ]}
          title={product.name}
        />
      <div className="flex gap-10 flex-col xl:flex-row rounded-2xl p-3 mb-6">
        {/* Images */}
        <div className="flex flex-1 gap-x-2 max-w-[477px]">
          <div className="flex-1 flexCenter flex-col gap-[7px] flex-wrap">
            {product.image.map((item, i) => (
              <img
                key={i}
                src={item}
                alt="product"
                className="object-cover aspect-square rounded-lg"
              />
            ))}
          </div>
          <div className="flex-[4] flex">
            <img src={image} alt="main-product" className="rounded-xl" />
          </div>
        </div>

        {/* Info */}
        <div className="flex-[1.5] rounded-2xl px-5 py-3 bg-primary">
          <h3 className="h3 leading-none">{product.name}</h3>

          {/* Rating */}
          <div className="flex items-baseline gap-x-5">
            <div className="flex items-center gap-x-2 text-secondary">
              <div className="flex gap-x-2">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStarHalfStroke />
              </div>
              <span className="medium-14">(122)</span>
            </div>
          </div>

          {/* Price */}
          <h4 className="h4 my-2">
            {currency}
            {product.price}.00
          </h4>
          <p className="max-w-[555px]">{product.description}</p>

       {/* Size selection */}
            {Array.isArray(product.sizes) && product.sizes.length > 0 && (
              <div className="flex flex-col gap-4 my-4 mb-5">
                <p className="medium-14">Select Size:</p>
                <div className="flex gap-2">
                  {product.sizes.map((item, i) => (
                      <button
                        key={i}
                        onClick={() => setSize(item)}
                        className={`px-4 py-2 rounded-lg border ${
                          size === item
                            ? "bg-black text-white"
                            : "bg-white text-black border-slate-300"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                </div>
              </div>
            )}

            {/* Color selection */}
            {Array.isArray(product.colors) && product.colors.length > 0 && (
              <div className="flex flex-col gap-4 my-4 mb-5">
                <p className="medium-14">Select Color:</p>
                <div className="flex gap-2">
                  {product.colors.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => setColor(item)}
                      className="h-9 w-9 rounded-full flexCenter ring-1 ring-slate-900/50"
                      style={{ background: item }}
                    >
                      {item === color && (
                        <FaCheck
                          className={item.toLowerCase() === "white" ? "text-black" : "text-white"}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}


          {/* Buttons */}
          <div className="flex items-center gap-x-4">
           {/* Buttons */}
              <div className="flex items-center gap-x-4">
                <button
                  onClick={() => {
                    const hasSizes = Array.isArray(product.sizes) && product.sizes.length > 0;
                    const hasColors = Array.isArray(product.colors) && product.colors.length > 0;

                    if (hasSizes && hasColors) {
                      if (!size || !color) {
                        alert("Please select both size and color before adding to cart.");
                        return;
                      }
                    } else if (hasSizes && !size) {
                      alert("Please select a size before adding to cart.");
                      return;
                    } else if (hasColors && !color) {
                      alert("Please select a color before adding to cart.");
                      return;
                    }

                    addToCart(product._id, color || "no-color", size || "no-size");
                  }}
                  disabled={
                    (Array.isArray(product.sizes) && product.sizes.length > 0 && !size) ||
                    (Array.isArray(product.colors) && product.colors.length > 0 && !color)
                  }
                  className={`btn-secondary !rounded-lg  flexCenter gap-x-2 capitalize ${
                    ((Array.isArray(product.sizes) && product.sizes.length > 0 && !size) ||
                      (Array.isArray(product.colors) && product.colors.length > 0 && !color))
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                >
                  Add to Cart
                  <TbShoppingBagPlus  className="text-xl text-red-600"/>
                </button>



            </div>
              


            <button className="btn-secondary !rounded-lg text-xl !py-3.5">
              <FaHeartPulse className="text-red-600" />
            </button>
          </div>

          <div className="flex items-center gap-x-2 mt-3">
            <FaTruckFast className="text-2xl" />
            <span className="medium-14">Free Delivery on orders over $500</span>
          </div>

          <hr className="my-3 w-2/3" />

          <div className="mt-2 flex flex-col gap-1 text-gray-30 text-[14px]">
            <p>Authenticity You Can Trust</p>
            <p>Enjoy Cash on Delivery for Your Convenience</p>
            <p>Easy Returns and Exchanges within 7 days</p>
          </div>
        </div>
      </div>

      {/* Extra Sections */}
      <RelatedProducts category={product.category} />
      <ProductDescription />
      <ProductFeatures />
    </div>
  );
};

export default Product;
