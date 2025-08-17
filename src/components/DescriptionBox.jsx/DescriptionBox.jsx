import React, { useState } from 'react';

const DescriptionBox = () => {
  const [activeTab, setActiveTab] = useState('description');

  return (
    <div className="mx-4 sm:mx-8 md:mx-16 lg:mx-24 my-8 md:my-12 border border-gray-200 rounded-lg shadow-sm overflow-hidden">
      {/* Navigation Tabs */}
      <div className="flex flex-col sm:flex-row border-b border-gray-200">
        <button
          onClick={() => setActiveTab('description')}
          className={`px-6 py-4 font-medium text-sm sm:text-base transition-colors ${
            activeTab === 'description'
              ? 'bg-white text-gray-900 font-semibold'
              : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
          }`}
        >
          Description
        </button>
        <button
          onClick={() => setActiveTab('reviews')}
          className={`px-6 py-4 font-medium text-sm sm:text-base transition-colors ${
            activeTab === 'reviews'
              ? 'bg-white text-gray-900 font-semibold'
              : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
          }`}
        >
          Reviews (122)
        </button>
      </div>

      {/* Content */}
      <div className="bg-white p-6 md:p-8">
        {activeTab === 'description' && (
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Our premium quality product is designed for comfort and style, crafted with 
              meticulous attention to detail. The perfect blend of fashion and functionality, 
              this item will quickly become your wardrobe favorite.
            </p>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Product Features:</h3>
              <ul className="space-y-2 pl-5 list-disc text-gray-700">
                <li>Made from 100% high-quality, breathable cotton for all-day comfort</li>
                <li>Reinforced stitching for enhanced durability</li>
                <li>Classic design that never goes out of style</li>
                <li>Available in multiple sizes to ensure the perfect fit</li>
                <li>Easy-care fabric that maintains its shape wash after wash</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Care Instructions:</h3>
              <p className="text-gray-700 leading-relaxed">
                Machine wash cold with similar colors. Tumble dry low or lay flat to dry. 
                Do not bleach. Iron on low heat if needed. For best results, wash inside out.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Additional Information:</h3>
              <p className="text-gray-700 leading-relaxed">
                Weight: 180 GSM | Fabric: 100% Cotton | Origin: Ethically sourced materials. 
                This product meets all international quality standards and comes with our 
                100% satisfaction guarantee.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="text-center py-8">
            <p className="text-gray-500">Reviews content will be displayed here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DescriptionBox;