import React from 'react'
import Title from "./Title";
import { blogs } from '../assets/data';
import { useNavigate } from 'react-router-dom';
const Blog = () => {
   const navigate = useNavigate();
  return (
    <section className="max-padd-container mt-16">
    <Title
      title1={"Popular"}
      title2={"Blog"}
      titleStyles={"pb-8"}
      paraStyles={"!block"}
    />
    {/* Container */}
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5
    '>
      {
        blogs.slice(0, 4).map((blog) =>(
          <div key={blog.title} className='relative'>
            <img src={blog.image} alt='blogImg' className='rounded-xl'/>
            {/* info */}
          <div>
              <p className='medium-14 mt-6'>{blog.category}</p>
              <h5 className='h5 pr-4 mb-1'>{blog.title}</h5>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deserunt, non!</p>
               <button  onClick={() => navigate(`/blog/${blog.id}`)} className="hover:underline mt-2 bold-14 cursor-pointer mb-3">Continue reading</button>
            </div>
          </div>
        ))
      }
    </div>
    </section>
  )
}

export default Blog