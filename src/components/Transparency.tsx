import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, DollarSign, FileText } from 'lucide-react';

const Transparency = () => {
  return (
    <section id="transparency" className="py-32 bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Financial <span className="font-serif text-golden font-normal italic">Transparency</span></h2>
          <p className="text-xl text-gray-400">100% of public donations go directly to our projects. Private donors cover our operating costs.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
            <PieChart className="w-12 h-12 text-golden mb-6" />
            <h3 className="text-2xl font-bold mb-4">Donation Allocation</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex justify-between items-center"><span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary"></div> Education</span> <span>45%</span></li>
              <li className="flex justify-between items-center"><span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald"></div> Healthcare</span> <span>25%</span></li>
              <li className="flex justify-between items-center"><span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-golden"></div> Farmers</span> <span>20%</span></li>
              <li className="flex justify-between items-center"><span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange"></div> Infrastructure</span> <span>10%</span></li>
            </ul>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
            <FileText className="w-12 h-12 text-sky mb-6" />
            <h3 className="text-2xl font-bold mb-4">Annual Reports</h3>
            <p className="text-gray-400 mb-6">Download our detailed financial statements and audit reports.</p>
            <div className="space-y-3">
              {['2025 Annual Report', '2024 Audit Report', 'CSR Impact Study'].map((doc, i) => (
                <button key={i} className="w-full text-left px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors flex justify-between items-center">
                  {doc} <FileText size={16} />
                </button>
              ))}
            </div>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm flex flex-col justify-center text-center items-center">
            <DollarSign className="w-16 h-16 text-emerald mb-4" />
            <h3 className="text-3xl font-bold mb-2">Donate with Trust</h3>
            <p className="text-gray-400 mb-8">We are fully audited and 80G certified for tax exemptions.</p>
            <button className="bg-emerald hover:bg-emerald/90 text-white w-full py-4 rounded-full font-bold text-lg transition-colors">
              Make a Contribution
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Transparency;