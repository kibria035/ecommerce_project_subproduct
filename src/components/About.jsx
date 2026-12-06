import React from 'react'
import Title from "./Title";
import testimonial from '../assets/testimonial.png'
import about from '../assets/about.png'
import { FaQuoteLeft } from 'react-icons/fa';
import { RiAdminLine, RiSecurePaymentLine, RiSoundModuleLine } from 'react-icons/ri';
import { FaUsersLine } from 'react-icons/fa6';
import { TbLocation } from 'react-icons/tb';
const About = () => {
  return (
    <section className="max-padd-container mt-16">
    
    {/* Container */}
    <div className='flex flex-col md:flex-row gap-5 gap-y-10'>
      <div className='flex-1 flexCenter flex-col'>
        <Title
          title1={"Customer"}
          title2={"Says"}
          title1Styles={"h3"}
          titleStyles={"!pb-2"}
          paraStyles={"!block"}
        />
        <img src={testimonial} alt='' height={55} width={55} className='rounded-full'/>
        <h4 className='h4 mt-6'>Md. Golam Kibria</h4>
        <p className='relative bottom-2'>CTO at Technomedia Limited</p>
        <FaQuoteLeft className='text-3xl'/>
        <p className='max-w-[222px] mt-5 text-center'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illo ipsam quam laborum delectus nihil nisi ea pariatur eaque maiores iure.</p>
        
      </div>
       {/* BANNER */}
       <div className='flex-[2] flex rounded-2xl relative'>
        <img src={about} alt='' className='rounded-2xl'/>
       
        <div className='absolute h-full w-full bg-white/30 top-0 left-0'/>
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/80 p-6 rounded-xl'>
          <h5 className='bold-18 text-center'>Top view in this <br/> week</h5>
          <h2 className='h2 Uppercase'>Trending</h2>
        </div>
       </div>
    {/* ABOUT */}
        <div className='flex-[1] flexCenter flex-col'>
          <Title
            title1={"About"}
            title2={"Us"}
            titleStyles={"!pb-2"}
            title1Styles={"h3"}
            paraStyles={"!block"}
          />
          <div className='flex flex-col items-start'>
            <div className='flexCenter gap-3 mb-3'>
              <RiSecurePaymentLine className='text-2xl'/>
              <div>
                <h4 className='text-2xl'>Fast & Secure</h4>
                <p>Optimized performance</p>
              </div>
            </div>

            <div className='flexCenter gap-3 mb-3'>
              <RiSoundModuleLine className='text-2xl'/>
              <div>
                <h4 className='text-2xl'>Advanced Filtering</h4>
                <p>Find items quickly</p>
              </div>
            </div>
            <div className='flexCenter gap-3 mb-3'>
              <FaUsersLine className='text-2xl'/>
              <div>
                <h4 className='text-2xl'>User Reviews</h4>
                <p>Ratings & feedback</p>
              </div>
            </div>

            <div className='flexCenter gap-3 mb-3'>
              <TbLocation className='text-2xl'/>
              <div>
                <h4 className='text-2xl'>Order Tracking</h4>
                <p>Live order status</p>
              </div>
            </div>

            <div className='flexCenter gap-3 mb-3'>
              <RiAdminLine  className='text-2xl'/>
              <div>
                <h4 className='text-2xl'>Admin Dashboard</h4>
                <p>Manage store easily</p>
              </div>
            </div>



          </div>


        </div>
      
    </div>
    </section>
  )
}

export default About