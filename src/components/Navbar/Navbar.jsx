import React, { useContext, useRef, useState } from 'react';
import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';
import nav_dropdown from '../Assets/nav_dropdown.png';

const Navbar = () => {
  const { getTotalCartItems } = useContext(ShopContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('auth-token');
    window.location.replace('/');
  };

  const navLinks = [
    { path: "/", label: "Shop" },
    { path: "/collection", label: "Collection" },
    { path: "/services", label: "Services" },
    { path: "/about", label: "About" }
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="logo" className="h-10" />
          <span className="text-xl font-bold text-gray-800">SHOPPER</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-gray-700 hover:text-red-500 font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-md text-gray-700 focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <img
            src={nav_dropdown}
            alt="menu"
            className={`w-8 h-8 transition-transform ${mobileMenuOpen ? 'rotate-90' : '-rotate-90'}`}
          />
        </button>

        {/* User Actions */}
        <div className="flex items-center gap-4">
          {localStorage.getItem('auth-token') ? (
            <button
              onClick={handleLogout}
              className="hidden sm:inline-block px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full font-medium transition-colors"
            >
              Logout
            </button>
          ) : (
            <Link to="/login">
              <button className="hidden sm:inline-block px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full font-medium transition-colors">
                Login
              </button>
            </Link>
          )}

          <Link to="/cart" className="relative">
            <img src={cart_icon} alt="cart" className="w-8 h-8" />
            {getTotalCartItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {getTotalCartItems()}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col space-y-2 p-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              {localStorage.getItem('auth-token') ? (
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md font-medium transition-colors"
                >
                  Logout
                </button>
              ) : (
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md font-medium transition-colors">
                    Login
                  </button>
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;