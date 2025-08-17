import React from 'react';
import new_collection from '../Assets/new_collections';
import Item from '../Item/Item';

const NewCollection = () => {
  return (
    <section className="flex flex-col items-center gap-3 py-10 px-5 md:py-16 md:px-10 mb-24">
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-800 text-center">
        NEW COLLECTION
      </h1>
      
      <div className="w-32 md:w-40 h-1.5 md:h-2 rounded-full bg-gray-800 my-4 md:my-6"></div>

      <div className="mt-8 md:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 w-full max-w-6xl px-4">
        {new_collection.map((item, i) => (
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

export default NewCollection;