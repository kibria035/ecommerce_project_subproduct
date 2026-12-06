import React from 'react'
import Title from "./Title";
import banner1 from '../assets/electronics-banner-1.png'
import banner2 from '../assets/electronics-banner-2.png'
const Banner = () => {
  return (
    <section className="max-padd-container mt-10">
      <Title
        title1={"Popular"}
        title2={"Banner"}
        titleStyles={"pb-8"}
        paraStyles={"!block"}
      />
      {/* Container */}
      <div className='flex flex-col sm:flex-row flex-wrap gap-4 xl:gap-14 gap-y-10'>
        <div className='flex-1'>
          <img src={banner1} alt='' className='rounded-lg' />
        </div>
        <div className='flex-1'>
          <img src={banner2} alt='' className='rounded-lg' />
        </div>
        
      </div>
    </section>
  )
}

export default Banner