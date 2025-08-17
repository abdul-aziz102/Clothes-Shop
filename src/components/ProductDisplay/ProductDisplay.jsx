import React, { useContext, useState } from 'react';
import star_icon from '../Assets/star_icon.png';
import star_dull_icon from '../Assets/star_dull_icon.png';
import { ShopContext } from '../../Context/ShopContext';

const ProductDisplay = (props) => {
  const { product } = props;
  const [selectedSize, setSelectedSize] = useState(null);
  const { addToCart } = useContext(ShopContext);

  const handleSizeSelect = (size) => {
    setSelectedSize(size);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 md:gap-12 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
      {/* Left Side - Images */}
      <div className="flex flex-col-reverse lg:flex-row gap-4 w-full lg:w-1/2">
        {/* Thumbnail Images */}
        <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-2">
          {[1, 2, 3, 4].map((item, index) => (
            <img
              key={index}
              src={product.image}
              alt={`Product thumbnail ${index + 1}`}
              className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-cover border border-gray-200 rounded-md cursor-pointer hover:scale-105 hover:border-red-500 transition-all duration-300"
            />
          ))}
        </div>
        
        {/* Main Image */}
        <div className="flex-1">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-auto max-h-[500px] lg:max-h-[600px] object-cover rounded-lg"
          />
        </div>
      </div>

      {/* Right Side - Product Info */}
      <div className="w-full lg:w-1/2 flex flex-col">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
        
        {/* Ratings */}
        <div className="flex items-center gap-1 mb-4">
          {[1, 2, 3].map((star) => (
            <img key={star} src={star_icon} alt="Star" className="w-5 h-5" />
          ))}
          <img src={star_dull_icon} alt="Dull star" className="w-5 h-5" />
          <p className="text-gray-500 text-sm ml-2">(50)</p>
        </div>
        
        {/* Prices */}
        <div className="flex flex-col gap-2 mb-6">
          <div className="text-gray-400 text-lg line-through">${product.old_price}</div>
          <div className="text-red-500 text-2xl font-semibold">${product.new_price}</div>
        </div>
        
        {/* Description */}
        <p className="text-gray-600 mb-6 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem enim, maiores corporis doloremque incidunt velit, itaque a, tenetur iusto deserunt porro nam perferendis quis nisi. Vero fugiat harum ducimus non.
        </p>
        
        {/* Sizes */}
        <div className="mb-8">
          <h2 className="text-gray-600 font-semibold mb-3">Select Size</h2>
          <div className="flex flex-wrap gap-3">
            {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
              <button
                key={size}
                onClick={() => handleSizeSelect(size)}
                className={`px-4 py-2 border rounded-md transition-all ${
                  selectedSize === size 
                    ? 'bg-red-500 text-white border-red-500' 
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
        
        {/* Add to Cart Button */}
        <button
          onClick={() => addToCart(product.id)}
          disabled={!selectedSize}
          className={`w-full md:w-48 py-3 px-6 rounded-md font-semibold transition-all ${
            selectedSize
              ? 'bg-red-500 hover:bg-red-600 text-white hover:scale-[1.02]'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          } mb-6`}
        >
          {selectedSize ? `ADD TO CART (${selectedSize})` : 'SELECT SIZE TO ADD TO CART'}
        </button>
        
        {/* Category and Tags */}
        <div className="text-sm text-gray-500 space-y-1">
          <p><span className="font-semibold text-gray-700">Category:</span> {product.category}</p>
          <p><span className="font-semibold text-gray-700">Tags:</span> Fashion, Casual</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;