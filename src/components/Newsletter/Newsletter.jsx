import React, { useState } from 'react';

const Newsletter = () => {
  const [send, setSend] = useState({
    email: ""
  });

  const handleChange = (e) => {
    setSend({...send, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!send.email) {
      alert("Please enter your email address");
      return;
    }
    alert("Thank you for subscribing!");
    setSend({ email: "" }); // Clear input after submission
  };

  return (
    <div className="w-full max-w-6xl min-h-[40vh] mx-auto mb-24 px-4 sm:px-6">
      <div className="bg-gradient-to-b from-[#fde1ff] to-[#e1ffea]/[0.22] rounded-3xl p-8 md:p-12 flex flex-col items-center justify-center gap-6 md:gap-8 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-800">
          Get Exclusive Offers on Your Email
        </h1>
        
        <p className="text-lg md:text-xl text-gray-700 max-w-2xl">
          Subscribe to our newsletter and stay updated
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-2xl">
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <input
              type="email"
              name="email"
              value={send.email}
              onChange={handleChange}
              placeholder="Your Email address"
              className="flex-1 px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-gray-700 placeholder-gray-400"
              required
            />
            
            <button
              type="submit"
              className="w-full sm:w-48 px-6 py-4 rounded-full bg-black hover:bg-gray-800 text-white font-medium transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            >
              Subscribe
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Newsletter;