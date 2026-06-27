// src/components/PropertyCard.jsx
import React from 'react';

const PropertyCard = ({ property }) => {
  const { title, price, district, propertyType, bedrooms, bathrooms, images, status } = property;

  // Function to auto-generate the custom Abuja WhatsApp text link
  const handleWhatsAppClick = () => {
    const formattedPrice = new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(price);

    const message = `Hello Nexora, I am highly interested in the ${title} (${propertyType}) located in ${district} listed for ${formattedPrice}. Is this property still available for inspection?`;
    
    // Using official Nexora receiver number (we can dynamic this later)
    const whatsappUrl = `https://wa.me/2347078165752?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
      {/* Property Image Container */}
      <div className="relative h-64 w-full overflow-hidden bg-gray-200">
        {/* Status Tag */}
        <span className={`absolute top-4 left-4 z-10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white rounded-sm shadow-md ${
          status === 'Available' ? 'bg-primary' : 'bg-charcoal/70'
        }`}>
          For {status === 'Rent' ? 'Rent' : 'Sale'}
        </span>
        
        {/* Property Thumbnail */}
        <img 
          src={images[0]} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Property Details */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="text-[11px] font-bold tracking-widest text-accent uppercase mb-1">
          {district}, Abuja
        </div>
        
        <h3 className="text-lg font-bold text-charcoal tracking-tight line-clamp-1 mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Specs: Bed / Bath / Type */}
        <div className="flex items-center space-x-4 text-xs text-gray-500 font-medium mb-4 pb-4 border-b border-gray-100">
          <span>{bedrooms} Beds</span>
          <span>•</span>
          <span>{bathrooms} Baths</span>
          <span>•</span>
          <span className="text-charcoal bg-luxury-gray px-2 py-0.5 rounded-sm">{propertyType}</span>
        </div>

        {/* Pricing & Custom Action */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <div>
            <span className="block text-[10px] text-gray-400 uppercase font-semibold tracking-wider">Price</span>
            <span className="text-xl font-extrabold text-primary tracking-tight">
              ₦{price.toLocaleString()}
              {status === 'Rent' && <span className="text-xs font-medium text-gray-400">/yr</span>}
            </span>
          </div>

          {/* Branded Direct WhatsApp Trigger */}
          <button 
            onClick={handleWhatsAppClick}
            className="bg-whatsapp hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider px-4 py-3 rounded-sm shadow-sm transition-all duration-200 flex items-center space-x-1"
          >
            <span>Chat Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;