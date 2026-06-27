// src/components/About.jsx
import React from 'react';

const About = () => {
  const values = [
    {
      title: "Vetted Capital Titles",
      desc: "Every plot, duplex, and penthouse in our collection undergoes rigorous legal verification and title searches with AGIS."
    },
    {
      title: "Prime Abuja Locations",
      desc: "We strictly curate listings in high-demand, high-security zones including Maitama, Asokoro, Wuse II, and Guzape."
    },
    {
      title: "Direct WhatsApp Access",
      desc: "Skip middle-men. Instantly connect directly with dedicated premium asset managers with a single tap."
    }
  ];

  return (
    <div className="bg-charcoal text-white py-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          
          {/* Left Heading Column */}
          <div className="lg:col-span-1">
            <span className="text-accent text-xs font-bold uppercase tracking-[0.2em] block mb-2">
              Inside Nexora Capital
            </span>
            <h2 className="text-3xl font-black tracking-tight uppercase mb-4 leading-tight">
              Redefining Luxury <br />Real Estate
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Nexora is a premium digital brokerage tailored for elite modern living in Nigeria's capital city. We match discerning buyers with unparalleled architectural masterpieces.
            </p>
          </div>

          {/* Right Value Grid Columns */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div key={idx} className="border-l-2 border-accent pl-6 py-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-2">
                  {val.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;