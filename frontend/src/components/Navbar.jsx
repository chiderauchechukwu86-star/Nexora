// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Helper to highlight the active page link smoothly
  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Buy', path: '/buy' },
    { name: 'Rent', path: '/rent' },
    { name: 'List Property', path: '/list' },
  ];

  return (
    <nav className="bg-primary/95 backdrop-blur-md text-white fixed top-0 left-0 w-full z-50 border-b border-white/5 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Luxury Brand Logo */}
        <Link to="/" className="flex flex-col group">
          <span className="text-xl font-black tracking-widest text-white group-hover:text-accent transition-colors duration-300">
            NEXORA
          </span>
          <span className="text-[9px] uppercase tracking-[0.34em] text-accent font-semibold -mt-1">
            Capital Estates
          </span>
        </Link>

        {/* Desktop Menu Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs font-bold uppercase tracking-wider transition-all duration-300 relative py-1 ${
                isActive(link.path) 
                  ? 'text-accent' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {link.name}
              {/* Animated underline for the active page */}
              {isActive(link.path) && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* Desktop Quick Action Contact Button */}
        <div className="hidden md:block">
          <a
            href="https://wa.me/2347078165752"
            target="_blank"
            rel="noreferrer"
            className="border border-accent text-accent hover:bg-accent hover:text-primary transition-all duration-300 text-xs font-bold uppercase tracking-widest px-5 py-3 rounded-sm"
          >
            Direct Broker
          </a>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none p-1"
          aria-label="Toggle Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer Menu Overlays */}
      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-primary border-b border-white/10 transition-all duration-300 shadow-2xl overflow-hidden ${
          isOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col space-y-4 px-6 py-6 bg-charcoal">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)} // Auto-close drawer on link click
              className={`text-xs font-bold uppercase tracking-wider py-1 ${
                isActive(link.path) ? 'text-accent' : 'text-gray-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/2347078165752"
            target="_blank"
            rel="noreferrer"
            className="bg-accent text-primary text-center text-xs font-bold uppercase tracking-widest py-3 rounded-sm"
          >
            Direct Broker
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;