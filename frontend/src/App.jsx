// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertyCard from './components/PropertyCard';
import About from './components/About';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop'; // Import ScrollToTop

// Pages
import BuyPage from './pages/BuyPage';
import RentPage from './pages/RentPage';
import ListPropertyPage from './pages/ListPropertyPage';
import LegalPage from './pages/LegalPage';

// Import 100-property data layer
import { allListings } from './data/properties';

const HomeDashboard = ({ listings }) => {
  const featured = listings.slice(0, 3);

  return (
    <>
      <Hero />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-10 pb-4 border-b border-gray-200">
          <h2 className="text-2xl font-black text-primary tracking-tight uppercase mb-1">
            Featured Capital Collections
          </h2>
          <p className="text-gray-500 text-sm">A handpicked introduction to our prime real estate configurations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
      <About />
    </>
  );
};

function App() {
  return (
    <Router>
      {/* Places the scroll reset listener at the root level */}
      <ScrollToTop /> 
      
      <div className="min-h-screen bg-luxury-gray flex flex-col justify-between">
        <div>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomeDashboard listings={allListings} />} />
            <Route path="/buy" element={<BuyPage properties={allListings} />} />
            <Route path="/rent" element={<RentPage properties={allListings} />} />
            <Route path="/list" element={<ListPropertyPage />} />
            <Route path="/legal" element={<LegalPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;