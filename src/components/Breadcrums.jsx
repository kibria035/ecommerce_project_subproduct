import React from 'react';
import { useNavigate } from 'react-router-dom';

const Breadcrums = ({ paths = [], title }) => {
  const navigate = useNavigate();

  return (
    <div className='max-w-6xl mx-auto my-2 mt-20'>
      <h1 className='text-xl text-gray-700 font-semibold'>
        <span className='cursor-pointer' onClick={() => navigate('/')}>Home</span>
        {paths.map((item, idx) => (
          <span key={idx}>
            {' / '}
            <span className='cursor-pointer' onClick={() => navigate(item.link)}>
              {item.name}
            </span>
          </span>
        ))}
        {' / '}
        <span>{title}</span>
      </h1>
    </div>
  );
};

export default Breadcrums;
