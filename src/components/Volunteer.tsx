import React from 'react';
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
export default Volunteer;