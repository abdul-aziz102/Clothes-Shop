import React from 'react';
import footer_logo from '../Assets/logo_big.png';
import instagram_icon from '../Assets/instagram_icon.png';
import pintester_icon from '../Assets/pintester_icon.png';
import whatsapp_icon from '../Assets/whatsapp_icon.png';

const Footer = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-12 py-16 px-4 bg-gray-50">
      {/* Logo Section */}
      <div className="flex items-center gap-5">
        <img src={footer_logo} alt="Footer Logo" className="h-16 w-auto" />
        <p className="text-4xl md:text-5xl font-bold text-gray-600">SHOPPER</p>
      </div>

      {/* Links Section */}
      <ul className="flex flex-wrap justify-center gap-6 md:gap-12 list-none">
        {['Company', 'Products', 'Offices', 'About', 'Contact'].map((item, index) => (
          <li 
            key={index}
            className="text-lg md:text-xl text-gray-600 hover:text-gray-900 cursor-pointer transition-colors"
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Social Icons */}
      <div className="flex gap-6">
        {[instagram_icon, pintester_icon, whatsapp_icon].map((icon, index) => (
          <div 
            key={index}
            className="p-3 bg-white border border-gray-200 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <img src={icon} alt={`Social icon ${index + 1}`} className="w-6 h-6" />
          </div>
        ))}
      </div>

      {/* Copyright Section */}
      <div className="flex flex-col items-center gap-8 w-full">
        <hr className="w-full max-w-4xl border-t border-gray-300" />
        <p className="text-gray-600 text-lg">
          © 2025 SHOPPER. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;