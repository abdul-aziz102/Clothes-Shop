import React from 'react';
import data_product from '../Assets/data';
import Item from '../Item/Item';

const Popular = () => {
  return (
    <section className="flex flex-col items-center gap-4 py-12 px-5 md:py-16 md:px-8 bg-white">
      
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 text-center">
        POPULAR IN WOMEN
      </h1>
      
      {/* Underline */}
      <div className="w-24 md:w-32 lg:w-40 h-1.5 bg-gray-800 rounded-full"></div>

      {/* Grid Section */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 w-full max-w-7xl mx-auto">
        {data_product.map((item, i) => (
          <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>
    </section>
  );
};

export default Popular;
