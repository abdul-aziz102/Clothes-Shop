import React from 'react';
import hand_icon from '../Assets/hand_icon.png';
import arrow_icon from '../Assets/arrow.png';
import hero_img from '../Assets/product_24.png';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 pt-20 md:pt-0  overflow-hidden">
      
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-red-200/40 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl -z-10 animate-pulse delay-2000"></div>
      
      {/* Left Content */}
      <div className="flex-1 flex flex-col justify-center text-center md:text-left gap-6 md:gap-10">
        
        <h2 className="text-lg md:text-xl font-semibold tracking-widest text-gray-700 uppercase">
          New Arrivals Only
        </h2>

        <div className="space-y-3 md:space-y-5">
          <div className="flex items-center justify-center md:justify-start gap-4">
            <p className="text-5xl md:text-7xl lg:text-8xl font-extrabold bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 text-transparent bg-clip-text">
              New
            </p>
            <img 
              src={hand_icon} 
              alt="Hand wave" 
              className="w-14 md:w-20 lg:w-24 h-auto animate-wiggle" 
            />
          </div>
          <p className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-gray-900 leading-tight">
            Collection
          </p>
          <p className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-800">
            For Everyone
          </p>
        </div>

        <Link 
          to="/collection" 
          className="group flex items-center justify-center gap-3 md:gap-4 w-52 md:w-72 h-14 md:h-20 rounded-full bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
        >
          <span className="text-white text-lg md:text-xl font-semibold tracking-wide">
            Latest Collection
          </span>
          <img 
            src={arrow_icon} 
            alt="Arrow" 
            className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-2 transition-transform duration-300" 
          />
        </Link>
      </div>

      {/* Right Image */}
      <div className="flex-1 flex items-center justify-center mt-10 md:mt-0 relative">
        <div className="absolute -top-10 -left-10 w-64 h-64 bg-gradient-to-br from-red-400/40 to-orange-300/30 blur-2xl rounded-full -z-10"></div>
        <img 
          src="hero.jpg" 
          alt="Featured product" 
          className="w-full max-w-sm rounded-lg shadow-lg md:max-w-lg lg:max-w-xl xl:max-w-2xl h-auto object-contain animate-float" 
        />
      </div>
    </section>
  );
};

export default Hero;
