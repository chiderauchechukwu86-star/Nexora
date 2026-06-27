// src/pages/LegalPage.jsx
import React from 'react';

const LegalPage = () => {
  const requirements = [
    { title: "Certificate of Occupancy (C of O)", status: "Required", desc: "Verification of the primary land title document issued by the FCT Minister." },
    { title: "AGIS Title Search", status: "Required", desc: "Official spatial database check at Abuja Geographic Information Systems to verify true ownership." },
    { title: "Approved Building Plans", status: "Required", desc: "Confirmation of development control approvals to ensure construction compliance." },
    { title: "Deed of Assignment", status: "Required", desc: "Clear legal tracing of transfer history from the original allottee to the current seller." }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-28 min-h-screen">
      <div className="mb-12 pb-6 border-b border-gray-200">
        <h1 className="text-3xl font-black text-primary uppercase mb-2">Title Verification Hub</h1>
        <p className="text-gray-500 text-sm">A simplified breakdown of standard document checks handled for Nexora listings.</p>
      </div>

      {/* Simplified Verification Table */}
      <div className="bg-white border border-gray-200 rounded-sm shadow-sm overflow-hidden mb-12">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-primary text-white text-[10px] uppercase tracking-wider">
              <th className="p-4">Document Type</th>
              <th className="p-4">Verification Check</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-xs text-charcoal">
            {requirements.map((req, index) => (
              <tr key={index} className="hover:bg-luxury-gray/50 transition-colors">
                <td className="p-4 font-bold uppercase tracking-wide text-primary">{req.title}</td>
                <td className="p-4 text-gray-500">{req.desc}</td>
                <td className="p-4">
                  <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">
                    {req.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Short Call to Action */}
      <div className="border border-gray-200 bg-white p-6 rounded-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h4 className="text-sm font-bold text-primary uppercase tracking-wide">Need official legal charting?</h4>
          <p className="text-gray-500 text-xs">Connect with legal representatives for processing title documentation or searches.</p>
        </div>
        <a 
          href="https://wa.me/2347078165752" 
          target="_blank" 
          rel="noreferrer"
          className="bg-primary hover:bg-charcoal text-white text-[10px] font-bold uppercase tracking-widest px-5 py-3 rounded-sm transition-colors whitespace-nowrap"
        >
          Contact Legal Desk
        </a>
      </div>
    </div>
  );
};

export default LegalPage;