// src/components/Hero.jsx
import React from 'react';

const Hero = () => {
  return (
    <div className="relative h-[70vh] w-full flex items-center justify-center bg-charcoal overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80')" }} 
      />
      
      {/* Clean, Uniform Dark Overlay for high contrast */}
      <div className="absolute inset-0 bg-charcoal/75 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-3xl w-full mx-auto px-6 text-center text-white mt-12">
        <span className="text-accent text-xs md:text-sm font-bold tracking-[0.3em] uppercase block mb-3">
          Welcome to Capital Luxury
        </span>
        
        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight mb-4 uppercase">
          DISCOVER YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-accent">
            ABUJA HAVEN
          </span>
        </h1>
        
        <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto font-medium tracking-wide leading-relaxed">
          A highly curated collection of premium duplexes, terraces, and penthouses across Maitama, Asokoro, and Wuse.
        </p>
      </div>
    </div>
  );
};

export default Hero;