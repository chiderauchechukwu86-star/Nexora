// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-primary text-white border-t border-white/10 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8 pb-12 border-b border-white/5">
        
        {/* Brand Info */}
        <div className="max-w-xs">
          <Link to="/" className="flex flex-col group">
            <span className="text-xl font-black tracking-wider block group-hover:text-accent transition-colors">
              NEXORA
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-accent block -mt-1 mb-4">
              Capital Estates
            </span>
          </Link>
          <p className="text-gray-400 text-xs leading-relaxed">
            The standard of premium luxury real estate curation across prime Federal Capital Territory nodes.
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-12 text-xs">
          <div>
            <h4 className="font-bold uppercase tracking-widest text-accent mb-3">Navigation</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/buy" className="hover:text-white transition-colors">Buy Properties</Link></li>
              <li><Link to="/rent" className="hover:text-white transition-colors">Rent Properties</Link></li>
              <li><Link to="/list" className="hover:text-white transition-colors">List an Asset</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-accent mb-3">Broker Access</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a 
                  href="https://wa.me/2347078165752" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Support
                </a>
              </li>
              <li><Link to="/legal" className="hover:text-white transition-colors">Legal & Titles</Link></li>
              <li><Link to="/legal" className="hover:text-white transition-colors">AGIS Verification</Link></li>
            </ul>
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-col md:flex-row justify-between text-[10px] text-gray-500 uppercase tracking-widest font-medium">
        <span>&copy; {new Date().getFullYear()} Nexora Capital. All Rights Reserved.</span>
        <span className="mt-2 md:mt-0">Abuja, Nigeria</span>
      </div>
    </footer>
  );
};

export default Footer;