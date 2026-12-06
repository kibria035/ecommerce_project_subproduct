import React from 'react'
// import Title from "./Title";
import { FaDribbble, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa6';
const NewsLetter = () => {
  return (
    <section className="max-padd-container border-t-[1px] border-b-[1px] border-primary py-4 mt-16">
 
    {/* Container */}
          <div className='flexBetween flex-wrap gap-7'>
            <div>
              <h4 className='text-5xl bold-14 uppercase tracking-wider'>Subscribe newsletter</h4>
              <p>Get information on Events, Sale & Offers</p>
            </div>
             <div>

              <div className='flex bg-primary'>
                <input className='p-4 bg-primary w-[266px] outline-none text-xl' type='email' placeholder='enter your Mail'/>
                <button className='btn-dark !rounded-none !text-[13px] !font-bold uppercase'>Submit</button>
              </div>
             </div>

             <div className='flex gap-x-3 pr-14'>
                <div className='w-10 h-10 rounded-full hover:bg-tertiary hover:text-white flexCenter transition-all duration-500'>
                  <FaFacebookF/>
                </div>
                <div className='w-10 h-10 rounded-full hover:bg-tertiary hover:text-white flexCenter transition-all duration-500'>
                  <FaInstagram/>
                </div>
                <div className='w-10 h-10 rounded-full hover:bg-tertiary hover:text-white flexCenter transition-all duration-500'>
                  <FaLinkedinIn/>
                </div>
                <div className='w-10 h-10 rounded-full hover:bg-tertiary hover:text-white flexCenter transition-all duration-500'>
                  <FaDribbble/>
                </div>
             </div>

          </div>
    </section>
  )
}

export default NewsLetter