import React, { useState } from 'react'
import loginImg from '../assets/login.png'


const Login = () => {
  const [currState,setCurrState] = useState('Sign Up')
  return (
    <div className='absolute top-0 left-0 h-full w-full z-50 bg-white'>
       {/* Container */}
       <div className=' flex h-full w-full'>
         <div className='w-1/2 hidden sm:block'>
            <img src={loginImg} alt='loginImg' className='object-cover h-full w-full' />
         </div>
          {/* form side */}
          <div className='flexCenter w-full sm:w-1/2 text-[90%]'>
             <form className='flex flex-col items-center w-[90%] sm:max-w-md m-auto gap-y-5'>
                 <div className='w-full mb-4'>
                   <h3 className='bold-36'>{currState}</h3>
                 </div>
                 {
                  currState === "Sign Up" && (
                    <div className='w-full'>
                      <label className='medium-15' htmlFor="name">Name</label>
                      <input className='w-full px-3 ring-1 ring-slate-900/5 rounded bg-primary py-2' type='text' placeholder='Enter Name' />
                    </div>
                  )
                 }
                 <div className='w-full'>
                      <label className='medium-15' htmlFor="email">Email</label>
                      <input  className='w-full px-3 ring-1 ring-slate-900/5 rounded bg-primary py-2' type='text' placeholder='Enter Email' />
                 </div>
                 <div className='w-full'>
                      <label className='medium-15' htmlFor="password">Password</label>
                      <input className='w-full px-3 ring-1 ring-slate-900/5 rounded bg-primary py-2' type='text' placeholder='Enter Email' />
                 </div>
                 {/* <div className='w-full'>
                      <label className='medium-15' htmlFor="email">Confirm Password</label>
                      <input className='w-full px-3 ring-1 ring-slate-900/5 rounded bg-primary py-2' type='text' placeholder='Enter Email' />
                 </div> */}
                 <button type='submit' className='btn-dark mt-5 w-full !py-[8px] !rounded'>
                  {
                    currState === "Sign Up" ? "Sign Up" : "Login"
                  }
                 </button>
                 <div className='w-full flex flex-col gap-y-3'>
                
                  {
                    currState === "Login" ? (
                      <>
                      <div className='underline medium-15'>Forgot your Password</div>
                      <div className='underline medium-15'>
                        Don't have an account ?
                        <span className='cursor-pointer' onClick={()=> setCurrState("Sign Up")}>Create Accound</span>
                      </div>
                      </>
                    ) : (
                        <div className='underline medium-15 cursor-pointer '>
                          Already have an account ?
                          <span className='cursor-pointer pl-1' onClick={()=> setCurrState("Login")}>Login</span>
                        </div>
                    )}
                 
                 </div>
             </form>
          </div>
       </div>
    </div>
  )
}

export default Login