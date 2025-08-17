import React, { useState } from 'react';

const CheckoutPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        postalCode: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Order placed successfully ✅\n" + JSON.stringify(formData, null, 2));
        // yahan backend API call bhi kar sakte ho order save karne ke liye
    };

    return (
        <div className="max-w-2xl mx-auto p-6 my-10 bg-white shadow-lg rounded-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Checkout</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                <input type="text" name="address" placeholder="Street Address" value={formData.address} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                <input type="text" name="postalCode" placeholder="Postal Code" value={formData.postalCode} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                
                <button type="submit" className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded transition-colors">
                    Place Order
                </button>
            </form>
        </div>
    );
};

export default CheckoutPage;
