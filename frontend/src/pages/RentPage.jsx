// src/pages/RentPage.jsx
import React, { useState } from 'react';
import PropertyCard from '../components/PropertyCard';

const RentPage = ({ properties }) => {
  // Isolate properties listed for lease/tenancy
  const rentProperties = properties.filter(p => p.status === 'Rent');
  
  // State variables for tracking dropdown filter choices
  const [districtFilter, setDistrictFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  // Exact matching categories from the data layer
  const districts = ['All', 'Maitama', 'Asokoro', 'Wuse II', 'Gwarinpa', 'Garki', 'Jahi', 'Utako', 'Lugbe', 'Guzape'];
  const propertyTypes = ['All', 'Duplex', 'Bungalow', 'Land', 'Apartment', 'Penthouse'];

  // Evaluation logic executing on state update
  const filtered = rentProperties.filter(p => {
    const matchesDistrict = districtFilter === 'All' || p.district === districtFilter;
    const matchesType = typeFilter === 'All' || p.propertyType === typeFilter;
    return matchesDistrict && matchesType;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-28 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-gray-200">
        <div>
          <h1 className="text-3xl font-black text-primary uppercase mb-1">Properties For Rent ({filtered.length})</h1>
          <p className="text-gray-500 text-sm">Luxury serviced listings and annual tenancies in the capital.</p>
        </div>

        {/* Dynamic Filters layout */}
        <div className="flex flex-wrap gap-3">
          {/* District Selector */}
          <select 
            value={districtFilter} 
            onChange={e => setDistrictFilter(e.target.value)} 
            className="bg-white border border-gray-200 text-xs font-bold uppercase p-3 rounded-sm outline-none cursor-pointer text-charcoal shadow-sm"
          >
            {districts.map(d => <option key={d} value={d}>{d === 'All' ? 'All Districts' : d}</option>)}
          </select>

          {/* Type Selector */}
          <select 
            value={typeFilter} 
            onChange={e => setTypeFilter(e.target.value)} 
            className="bg-white border border-gray-200 text-xs font-bold uppercase p-3 rounded-sm outline-none cursor-pointer text-charcoal shadow-sm"
          >
            {propertyTypes.map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
          </select>
        </div>
      </div>

      {/* Grid Display Logic */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(p => <PropertyCard key={p.id} property={p} />)}
        </div>
      ) : (
        <div className="text-center py-20 bg-white border border-gray-200 rounded-sm shadow-sm">
          <h3 className="text-lg font-bold text-primary mb-1">No assets found matching criteria</h3>
          <p className="text-gray-400 text-sm">Try tweaking your district or asset type choice.</p>
        </div>
      )}
    </div>
  );
};

export default RentPage;