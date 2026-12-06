import React, { useContext, useEffect, useState } from "react";
import Title from "./Title";
import Item from "./Item";
import { ShopContext } from "../context/ShopContext";
// import {products} from '../assets/data'
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Autoplay } from "swiper/modules";

const NewArrivals = () => {
  const { products } = useContext(ShopContext);
  const [PopularProducts, setPopularProducts] = useState([]);

  useEffect(() => {
    const data = products.slice(0, 20);
    setPopularProducts(data);
  }, [products]);

  return (
    <section className="max-padd-container mt-16">
      <Title
        title1={"New"}
        title2={"Arrivals"}
        titleStyles={"pb-8"}
        paraStyles={"!block "}
      />
      {/* Container */}
      <Swiper
        slidesPerView={1}
        grabCursor={true}
        spaceBetween={30}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        breakpoints={{
          300: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          666: {
            slidesPerView: 3,
            spaceBetween: 40,
          },
          900: {
            slidesPerView: 4,
            spaceBetween: 50,
          },
          1300: {
            slidesPerView: 5,
            spaceBetween: 50,
          },
        }}
        modules={[Autoplay]}
        className="h-[399px] mt-5"
      >
        {PopularProducts.map((product) => (
          <SwiperSlide key={product._id}>
            <Item product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default NewArrivals;
