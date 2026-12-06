import React from 'react'
import headphones from '../assets/headphones.png'
import { FaArrowRightLong } from 'react-icons/fa6'

const Hero = () => {
  return (
    <section className='max-padd-container mt-16'>
      <div className='grid grid-cols-1 xs:grid-cols-2 bg-hero bg-cover bg-center bg-no-repeat rounded-2xl h-[633px] overflow-hidden'>
        
        {/* Left Side */}
        <div className='flex items-end p-6'>
          <div className='text-white max-w-xs'>
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo provident, ab quibusdam facilis voluptates veritatis impedit consectetur alias itaque vitae.
            </p>
            <button className='btn-white mt-6'>Explore more</button>
          </div>
        </div>

        {/* Right Side */}
        <div className='hidden xs:flex items-end justify-end p-6 mb-3'>
          <div className='bg-white rounded-2xl p-2 w-[211px] relative top-10 right-0'>
            <img 
              src={headphones} 
              alt='Headphones' 
              className='rounded-2xl bg-slate-900/10 w-full'
            />
            <button className='btn-light !py-1 !text-xs flexCenter gap-2 mt-2'>
              Explore this product <FaArrowRightLong />
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
