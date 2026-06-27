import React, { useState } from 'react';

const ListPropertyPage = () => {
  const [formData, setFormData] = useState({ title: '', price: '', district: '', type: '', status: 'Sale' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting property configuration:", formData);
    // We will hook this directly to our Express API route post method later!
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-24 min-h-screen">
      <h1 className="text-3xl font-black text-primary uppercase mb-2">List Your Asset</h1>
      <p className="text-gray-500 text-sm mb-8">Submit your verified Abuja property details directly to our catalogue network.</p>
      
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-sm border border-gray-200 shadow-sm space-y-4">
        <div>
          <label className="block text-xs uppercase font-bold tracking-wider text-gray-500 mb-1">Property Title</label>
          <input type="text" required className="w-full border border-gray-200 p-3 text-sm outline-none focus:border-accent" placeholder="e.g. 5-Bedroom Fully Detached Mansion" onChange={e => setFormData({...formData, title: e.target.value})}/>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase font-bold tracking-wider text-gray-500 mb-1">Price (₦)</label>
            <input type="number" required className="w-full border border-gray-200 p-3 text-sm outline-none focus:border-accent" onChange={e => setFormData({...formData, price: e.target.value})}/>
          </div>
          <div>
            <label className="block text-xs uppercase font-bold tracking-wider text-gray-500 mb-1">Status</label>
            <select className="w-full border border-gray-200 p-3 text-sm outline-none focus:border-accent" onChange={e => setFormData({...formData, status: e.target.value})}>
              <option value="Sale">For Sale</option>
              <option value="Rent">For Rent</option>
            </select>
          </div>
        </div>
        <button type="submit" className="w-full bg-primary hover:bg-charcoal text-white text-xs font-bold uppercase tracking-widest py-4 transition-colors">
          Publish Listing
        </button>
      </form>
    </div>
  );
};

export default ListPropertyPage;