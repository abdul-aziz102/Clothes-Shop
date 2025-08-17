import React from 'react'

const Offer = () => {
  return (
    <div className="w-full max-w-7xl mx-auto my-20 px-4 sm:px-6 lg:px-10">
      <div className="bg-gradient-to-b from-[#fde1ff] to-[#e1ffea]/[0.22] rounded-3xl p-6 sm:p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between shadow-md">
        
        {/* Left Content */}
        <div className="flex-1 flex flex-col gap-3 sm:gap-5 text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug">
            Exclusive
          </h1>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug mb-2">
            Offers For You
          </h1>
          <p className="text-base sm:text-lg lg:text-xl font-medium text-gray-700">
            ONLY ON BEST SELLERS PRODUCTS
          </p>
          <button className="w-full sm:w-48 h-12 sm:h-14 rounded-full bg-red-600 hover:bg-red-700 text-white text-base sm:text-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg mt-4">
            Check Now
          </button>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center items-center mt-8 lg:mt-0">
          <img 
            src="ex.jpg"
            alt="Exclusive offer" 
            className="w-60 sm:w-72 lg:w-[400px] xl:w-[460px] object-contain" 
          />
        </div>
      </div>
    </div>
  );
};

export default Offer;
