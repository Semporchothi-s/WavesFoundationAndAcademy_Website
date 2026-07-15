import React from 'react';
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
export default News;