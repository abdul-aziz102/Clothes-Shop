import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fde1ff] to-[#e1ffea22] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">About SHOPPER</h1>
        <p className="text-lg text-gray-600">Your trusted shopping destination</p>
      </div>

      <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-lg shadow-md">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            Founded in 2023, SHOPPER began as a small passion project and has grown into a premier online shopping destination. 
            We're committed to bringing you quality products with exceptional customer service at prices that won't break the bank.
          </p>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            To revolutionize online shopping by combining cutting-edge technology with personalized service, creating 
            a seamless experience that puts our customers first.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">What We Offer</h2>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Curated selection of high-quality products</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Fast and reliable shipping</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Exceptional customer service</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Competitive pricing</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Values</h2>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="mr-2">❤️</span>
                <span>Customer satisfaction above all</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">🌱</span>
                <span>Sustainable business practices</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✨</span>
                <span>Continuous innovation</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">🤝</span>
                <span>Community engagement</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;