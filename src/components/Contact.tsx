import { MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop')] opacity-20 bg-cover bg-center"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Get in <span className="font-serif text-primary font-normal italic">Touch</span></h2>
            <p className="text-gray-400 text-lg mb-12">Whether you want to volunteer, donate, or just learn more about our work, we'd love to hear from you.</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <input type="text" placeholder="First Name" className="w-full bg-charcoal border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary" />
                <input type="text" placeholder="Last Name" className="w-full bg-charcoal border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full bg-charcoal border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary" />
              <textarea placeholder="Message" rows={4} className="w-full bg-charcoal border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary"></textarea>
              <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-colors">Send Message</button>
            </form>
          </div>
          <div className="space-y-8">
            <div className="flex items-center gap-4"><Mail className="text-primary" /> hello@antigravityfoundation.org</div>
            <div className="flex items-center gap-4"><Phone className="text-primary" /> +91 98405 87856</div>
            <div className="flex items-center gap-4"><MapPin className="text-primary" /> 123 Rural Development Center, New Delhi, India</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;