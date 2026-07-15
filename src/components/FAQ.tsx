import React from 'react';
const FAQ = () => (
  <section id="faq" className="py-24 bg-white">
    <div className="max-w-3xl mx-auto px-6">
      <h2 className="text-3xl font-bold text-charcoal mb-12 text-center">Frequently Asked <span className="font-serif text-primary italic">Questions</span></h2>
      <div className="space-y-6">
        {[
          { q: 'Is my donation tax-deductible?', a: 'Yes, all donations are 100% tax-deductible under section 80G of the Income Tax Act.' },
          { q: 'Can I sponsor a specific child?', a: 'Yes, our Child Sponsorship program allows you to connect with and support a specific childs education.' },
          { q: 'How is the foundation funded?', a: 'We rely on individual donations, corporate CSR partnerships, and grants. Private donors cover our overhead.' }
        ].map((faq, i) => (
          <div key={i} className="border-b border-gray-100 pb-6">
            <h4 className="text-lg font-bold text-charcoal mb-2">{faq.q}</h4>
            <p className="text-gray-600">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default FAQ;