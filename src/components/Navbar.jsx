import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Sun, Moon, Menu as MenuIcon, X, UtensilsCrossed } from 'lucide-react';

const Navbar = ({ onCartToggle }) => {
  const { cartCount, theme, toggleTheme } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Veg Items', path: '/menu?filter=veg' },
    { name: 'Non-Veg Items', path: '/menu?filter=non-veg' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleMobileLinkClick = (path) => {
    setIsMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-40 transition-all duration-300 glass-nav shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-2.5 rounded-xl bg-primary-500 text-white shadow-lg shadow-primary-500/20 group-hover:scale-105 transition-transform duration-300">
              <UtensilsCrossed className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-tight text-stone-900 dark:text-white leading-none">
                Bites <span className="text-primary-500 font-sans font-light">&</span> Brews
              </span>
              <span className="text-[10px] tracking-[0.2em] font-sans font-semibold uppercase text-stone-500 dark:text-stone-400">
                Gourmet Craft
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => `
                  text-sm font-semibold tracking-wide transition-colors duration-200 hover:text-primary-500
                  ${isActive ? 'text-primary-500' : 'text-stone-600 dark:text-stone-300'}
                `}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-dark-800 transition-colors duration-200 focus:outline-none"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 animate-spin-slow" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onCartToggle}
              className="relative p-3 rounded-full text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-dark-800 transition-all duration-200 focus:outline-none group"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-5.5 h-5.5 group-hover:scale-110 transition-transform duration-200" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-dark-950 animate-bounce-soft shadow-lg shadow-primary-500/30">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile controls (hamburger & cart) */}
          <div className="flex lg:hidden items-center space-x-2">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-dark-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Cart Button */}
            <button
              onClick={onCartToggle}
              className="relative p-2.5 rounded-full text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-dark-800 transition-all"
            >
              <ShoppingBag className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-primary-500 text-[9px] font-bold text-white ring-2 ring-white dark:ring-dark-950">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-full text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-dark-800 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-stone-900/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Navigation Drawer */}
      <div className={`
        fixed top-0 right-0 h-full w-4/5 max-w-sm z-50 shadow-2xl bg-stone-50 dark:bg-dark-900 border-l border-stone-200/50 dark:border-stone-800/40 p-6 transition-transform duration-300 ease-out transform lg:hidden
        ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="flex justify-between items-center mb-8 border-b border-stone-200/50 dark:border-stone-800/40 pb-4">
          <Link to="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="p-2 rounded-lg bg-primary-500 text-white">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <span className="font-serif text-xl font-bold text-stone-900 dark:text-white">
              Bites & Brews
            </span>
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 rounded-full hover:bg-stone-200 dark:hover:bg-dark-800 text-stone-600 dark:text-stone-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col space-y-4">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleMobileLinkClick(link.path)}
              className="text-left py-3 px-4 rounded-xl text-base font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-dark-800 hover:text-primary-500 transition-all"
            >
              {link.name}
            </button>
          ))}
        </div>

        <div className="absolute bottom-8 left-6 right-6">
          <div className="text-center text-xs text-stone-400">
            <p className="font-serif italic mb-1 text-stone-500 dark:text-stone-300">"Every flavor tells a story"</p>
            <p>&copy; 2026 Bites & Brews. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
