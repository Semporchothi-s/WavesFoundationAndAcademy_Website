import { motion, useScroll, useTransform } from 'framer-motion';
// import CountUp from 'react-countup';
import { ArrowRight, Heart, Users } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);

  const stats = [
    { label: 'Children Educated', value: 5000, suffix: '+' },
    { label: 'Villages Reached', value: 120, suffix: '' },
    { label: 'Farmers Supported', value: 850, suffix: '+' },
    { label: 'Volunteers', value: 300, suffix: '+' },
  ];

  return (
    <section id="hero" className="relative h-screen w-full flex flex-col justify-center overflow-hidden">
      {/* Background Image / Video Placeholder */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop"
          alt="Children smiling" 
          className="w-full h-full object-cover object-center scale-110"
        />
        {/* Overlay 25% dark as per spec, adjusted slightly for better text legibility */}
        <div className="absolute inset-0 bg-black/50"></div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20 pb-32 lg:pb-40">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Every Child Deserves The <span className="font-serif text-golden font-normal italic">Opportunity</span> to Learn.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl font-light">
              Building brighter futures through education, compassion, and sustainable rural development.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
              <Heart size={20} />
              Donate Now
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
              <Users size={20} />
              Sponsor a Child
            </button>
            <button className="bg-transparent hover:bg-white/10 text-white px-8 py-4 rounded-full font-medium text-lg transition-all flex items-center gap-2 group">
              Volunteer
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Stats Counter Bar at Bottom */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-black/20 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1 font-serif">
                  {stat.value}
                  {stat.suffix}
                </div>
                <div className="text-sm text-gray-300 uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
