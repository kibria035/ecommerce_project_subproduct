import React from 'react'
import { RiSecurePaymentLine } from 'react-icons/ri'
import { TbArrowBackUp, TbTruckDelivery } from 'react-icons/tb'

const ProductFeatures = () => {
  return (
    <div className='bg-primary rounded-xl'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 rounded-xl'>
                <div className='flexCenter gap-x-4 p-2 rounded-xl'>
                     <div className='text-3xl'><TbArrowBackUp className='mb-3 text-yellow-500'/></div>
                        <div>
                            <h4 className='h4 capitalize'>Esy Return</h4>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore, molestiae?</p>
                            
                    </div>
                </div>
                <div className='flexCenter gap-x-4 p-2 rounded-xl'>
                    <div className='text-3xl'><TbTruckDelivery className='mb-3 text-red-500'/></div>
                        <div>
                            <h4 className='h4 capitalize'>FastDelivery</h4>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore, molestiae?</p>

                    </div>
                </div>
                <div className='flexCenter gap-x-4 p-2 rounded-xl'>
                <div className='text-3xl'><RiSecurePaymentLine className='mb-3 text-yellow-500'/></div>
                    <div>
                        <h4 className='h4 capitalize'>Secure Payment</h4>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore, molestiae?</p>

                    </div>
                </div>
        </div>
    </div>
  )
}

export default ProductFeatures