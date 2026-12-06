import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import NewArrivals from '../components/NewArrivals';
import PopularProducts from '../components/PopularProducts';
import Banner from '../components/Banner';
import Category from '../components/Category';
import About from '../components/About';
import Blog from '../components/Blog';
import NewsLetter from '../components/NewsLetter';
const Home = () => {
  return (
    <>
    <Hero />
    <Category/>
    <NewArrivals/>
    <PopularProducts/>
    <Banner/>
    <Features/>
    <About/>
    <Blog/>
    <NewsLetter/>

    </>
  )
}

export default Home