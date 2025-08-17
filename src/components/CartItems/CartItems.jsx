import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';   // <-- useNavigate import
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';

const CartItems = () => {
    const { all_product, cartItems, addToCart, removeFromCart } = useContext(ShopContext);
    const navigate = useNavigate();   // <-- navigation hook

    const calculateTotal = () => {
        let total = 0;
        all_product.forEach((product) => {
            if (cartItems[product.id] > 0) {
                total += product.new_price * cartItems[product.id];
            }
        });
        return total.toFixed(2);
    };

    const countItems = () => {
        let count = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) count += cartItems[item];
        }
        return count;
    };

    return (
        <div className="mx-4 sm:mx-8 md:mx-16 lg:mx-24 my-8 md:my-12 font-sans">
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">Your Cart</h1>
            
            {countItems() === 0 ? (
                <div className="text-center py-12">
                    <p className="text-lg text-gray-600 mb-6">Your cart is empty</p>
                    <Link 
                        to='/' 
                        className="inline-block px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded transition-colors"
                    >
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <>
                    {/* cart products yahan same rakho jo pehle the... */}

                    {/* Cart Summary */}
                    <div className="mt-8 max-w-md ml-auto border-t border-gray-200 pt-6">
                        <div className="flex justify-between mb-3 text-gray-600">
                            <span>Subtotal ({countItems()} items):</span>
                            <span>${calculateTotal()}</span>
                        </div>
                        <div className="flex justify-between mb-3 text-gray-600">
                            <span>Shipping:</span>
                            <span>Free</span>
                        </div>
                        <div className="flex justify-between mt-4 pt-4 border-t border-gray-200 font-semibold text-lg">
                            <span>Total:</span>
                            <span>${calculateTotal()}</span>
                        </div>

                        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-end items-center">
                            <Link 
                                to='/' 
                                className="text-blue-600 hover:text-blue-800 hover:underline text-sm transition-colors"
                            >
                                Continue Shopping
                            </Link>
                            <button 
                                onClick={() => navigate('/checkout')}   // <-- navigate checkout page
                                className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded transition-colors"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default CartItems;
