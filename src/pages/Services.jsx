import React from 'react';

const Services = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fde1ff] to-[#e1ffea22] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">Our Premium Services</h1>
        <p className="text-lg text-gray-600">Enhancing your shopping experience</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Service Card 1 */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="text-4xl mb-4">🚚</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Fast & Free Shipping</h3>
          <p className="text-gray-600">Enjoy free delivery on all orders over $50 with our express shipping options.</p>
        </div>

        {/* Service Card 2 */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="text-4xl mb-4">↩️</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Easy Returns</h3>
          <p className="text-gray-600">30-day hassle-free return policy on all products, no questions asked.</p>
        </div>

        {/* Service Card 3 */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="text-4xl mb-4">🛡️</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Quality Guarantee</h3>
          <p className="text-gray-600">All products come with a 1-year warranty against manufacturing defects.</p>
        </div>

        {/* Service Card 4 */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="text-4xl mb-4">📱</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">24/7 Support</h3>
          <p className="text-gray-600">Our customer service team is available around the clock to assist you.</p>
        </div>

        {/* Service Card 5 */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="text-4xl mb-4">🎁</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Gift Services</h3>
          <p className="text-gray-600">Special gift wrapping and personalized messages available for all orders.</p>
        </div>

        {/* Service Card 6 */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="text-4xl mb-4">💳</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Flexible Payments</h3>
          <p className="text-gray-600">Multiple payment options including installment plans available.</p>
        </div>
      </div>
    </div>
  );
};

export default Services;