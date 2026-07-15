const fs = require('fs');
const path = require('path');

const components = {
  Transparency: `import React from 'react';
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
export default Transparency;`,

  Gallery: `import React from 'react';
const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1596766467364-77f59d5dc019?q=80&w=800&auto=format&fit=crop",
  ];
  return (
    <section id="gallery" className="py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-12 text-center">
          Life in the <span className="font-serif text-primary font-normal italic">Villages</span>
        </h2>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, i) => (
            <div key={i} className="break-inside-avoid rounded-2xl overflow-hidden group">
              <img src={img} alt="Gallery" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Gallery;`,

  Volunteer: `import React from 'react';
import { HandHeart } from 'lucide-react';
const Volunteer = () => (
  <section id="volunteer" className="py-32 bg-sky text-white">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <HandHeart className="w-16 h-16 mx-auto mb-6 text-white/80" />
      <h2 className="text-4xl md:text-6xl font-bold mb-6">Become a <span className="font-serif text-charcoal font-normal italic">Volunteer</span></h2>
      <p className="text-xl max-w-2xl mx-auto mb-10 text-white/90">Join our community of changemakers. Whether you have 2 hours a week or want to join a summer camp, your time can change a life.</p>
      <button className="bg-charcoal text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-black transition-colors">
        Join the Movement
      </button>
    </div>
  </section>
);
export default Volunteer;`,

  CSR: `import React from 'react';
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
export default CSR;`,

  News: `import React from 'react';
const News = () => (
  <section id="news" className="py-24 bg-cream">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-3xl font-bold text-charcoal mb-8 text-center">News & <span className="font-serif text-orange italic">Events</span></h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-6 items-center">
          <div className="w-24 h-24 bg-gray-200 rounded-xl shrink-0 overflow-hidden"><img src="https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?q=80&w=200&auto=format&fit=crop" alt="Event" className="w-full h-full object-cover" /></div>
          <div>
            <div className="text-sm text-primary font-semibold mb-1">Upcoming</div>
            <h4 className="text-lg font-bold text-charcoal">Annual Medical Camp - Rampur</h4>
            <p className="text-sm text-gray-500 mt-2">August 15, 2026</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-6 items-center">
          <div className="w-24 h-24 bg-gray-200 rounded-xl shrink-0 overflow-hidden"><img src="https://images.unsplash.com/photo-1595822538166-568ebba63f69?q=80&w=200&auto=format&fit=crop" alt="Event" className="w-full h-full object-cover" /></div>
          <div>
            <div className="text-sm text-emerald font-semibold mb-1">Latest News</div>
            <h4 className="text-lg font-bold text-charcoal">50th Solar Pump Installed!</h4>
            <p className="text-sm text-gray-500 mt-2">July 10, 2026</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default News;`,

  FAQ: `import React from 'react';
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
export default FAQ;`,

  Contact: `import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
const Contact = () => (
  <section id="contact" className="py-32 bg-charcoal text-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-bold mb-6">Get in <span className="font-serif text-golden italic">Touch</span></h2>
          <p className="text-gray-400 mb-12">Have questions about our programs, volunteering, or donations? We'd love to hear from you.</p>
          <div className="space-y-6">
            <div className="flex items-center gap-4"><Mail className="text-primary" /> hello@antigravityfoundation.org</div>
            <div className="flex items-center gap-4"><Phone className="text-primary" /> +91 98405 87856</div>
            <div className="flex items-center gap-4"><MapPin className="text-primary" /> 123 Rural Development Center, New Delhi, India</div>
          </div>
        </div>
        <div className="bg-white/5 p-8 rounded-3xl backdrop-blur-sm border border-white/10">
          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full bg-charcoal border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary" />
            <input type="email" placeholder="Email Address" className="w-full bg-charcoal border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary" />
            <textarea placeholder="Message" rows="4" className="w-full bg-charcoal border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary"></textarea>
            <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-colors">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </section>
);
export default Contact;`,

  Footer: `import React from 'react';
const Footer = () => (
  <footer className="bg-black text-white py-12 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold font-serif text-xl">AF</div>
        <span className="font-bold text-lg tracking-tight">Antigravity Foundation</span>
      </div>
      <div className="text-sm text-gray-500">© 2026 Antigravity Rural Education & Development Foundation. All rights reserved.</div>
      <div className="flex gap-4">
        <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
      </div>
    </div>
  </footer>
);
export default Footer;`
};

for (const [name, content] of Object.entries(components)) {
  fs.writeFileSync(path.join(__dirname, 'src', 'components', name + '.tsx'), content);
}
