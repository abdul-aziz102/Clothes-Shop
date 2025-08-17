import React from 'react';
import arrow_icon from '../Assets/breadcrum_arrow.png';

const Breadcrums = (props) => {
    const { product } = props;
    
    return (
        <div className="flex flex-wrap items-center gap-2 text-gray-500 text-sm md:text-base font-medium mx-4 sm:mx-8 md:mx-12 lg:mx-24 my-6 md:my-8 capitalize">
            <span>HOME</span>
            <img src={arrow_icon} alt=">" className="w-2.5 h-2.5 object-contain" />
            <span>SHOP</span>
            <img src={arrow_icon} alt=">" className="w-2.5 h-2.5 object-contain" />
            <span>{product.category}</span>
            <img src={arrow_icon} alt=">" className="w-2.5 h-2.5 object-contain" />
            <span className="text-gray-700">{product.name}</span>
        </div>
    );
};

export default Breadcrums;