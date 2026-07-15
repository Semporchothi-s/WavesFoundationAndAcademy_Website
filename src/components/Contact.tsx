import React from 'react';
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
export default Contact;