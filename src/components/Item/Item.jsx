import React from 'react';
import { Link } from 'react-router-dom';

const Item = (props) => {
  return (
    <div className="w-full max-w-xs sm:max-w-sm md:max-w-[350px] mx-auto transition-transform duration-300 hover:scale-105 flex flex-col items-center text-center">
      <Link to={`/product/${props.id}`} onClick={() => window.scrollTo(0, 0)}>
        <img 
          src={props.image} 
          alt={props.name} 
          className="w-full rounded-lg object-cover aspect-square"
        />
      </Link>
      
      <p className="mt-2.5 mb-1.5 text-lg font-medium text-gray-900 md:text-xl">
        {props.name}
      </p>
      
      <div className="flex gap-3 flex-wrap justify-center">
        <div className="text-base font-semibold text-gray-700 md:text-lg">
          ${props.new_price}
        </div>
        <div className="text-base font-medium text-gray-500 line-through md:text-lg">
          ${props.old_price}
        </div>
      </div>
    </div>
  );
};

export default Item;