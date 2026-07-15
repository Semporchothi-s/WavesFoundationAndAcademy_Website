import React from 'react';
const CSR = () => (
  <section id="csr" className="py-32 bg-white">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <h2 className="text-4xl font-bold text-charcoal mb-6">CSR <span className="font-serif text-primary font-normal italic">Partnerships</span></h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">Partner with us to fulfill your Corporate Social Responsibility goals. Adopt a village, sponsor a school, or organize corporate volunteering days.</p>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="p-8 border border-gray-100 rounded-3xl bg-cream shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-2xl font-bold mb-4 text-charcoal">Village Adoption</h3>
          <p className="text-gray-500">Holistic development of a single village over 3-5 years.</p>
        </div>
        <div className="p-8 border border-gray-100 rounded-3xl bg-cream shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-2xl font-bold mb-4 text-charcoal">School Sponsorship</h3>
          <p className="text-gray-500">Fund infrastructure, digital labs, and teachers for one school.</p>
        </div>
        <div className="p-8 border border-gray-100 rounded-3xl bg-cream shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-2xl font-bold mb-4 text-charcoal">Impact Reporting</h3>
          <p className="text-gray-500">Receive detailed ESG-compliant impact metrics and stories.</p>
        </div>
      </div>
    </div>
  </section>
);
export default CSR;