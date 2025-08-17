import React from 'react';
import data_product from '../Assets/data';
import Item from '../Item/Item';

const RelatedProducts = () => {
    return (
        <div className="w-full bg-gray-50 py-10 md:py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 text-center mb-2">
                Related Products
            </h1>
            <div className="w-32 h-1 bg-red-500 rounded-full mb-8 md:mb-12"></div>
            
            <div className="w-full max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                {data_product.slice(0, 4).map((item, i) => {
                    const discount = Math.round(((item.old_price - item.new_price) / item.old_price) * 100);
                    return (
                        <Item
                            key={i}
                            id={item.id}
                            name={item.name}
                            image={item.image}
                            new_price={item.new_price}
                            old_price={item.old_price}
                            rating={item.rating}
                            discount={discount}
                        />
                    );
                })}
            </div>

            <button className="mt-10 md:mt-14 px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-md transition-colors duration-300 shadow-md hover:shadow-lg">
                View More Products
            </button>
        </div>
    );
};

export default RelatedProducts;