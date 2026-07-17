import photo2 from '../assets/pexels-equalstock-20356784.jpg';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Shield } from 'lucide-react';

const About = () => {
  const values = [
    { icon: <Heart className="w-6 h-6 text-primary" />, title: 'Compassion', desc: 'Acting with empathy and kindness towards every individual.' },
    { icon: <Shield className="w-6 h-6 text-primary" />, title: 'Integrity', desc: 'Upholding transparency and honesty in all our actions.' },
    { icon: <Target className="w-6 h-6 text-primary" />, title: 'Impact', desc: 'Focusing on measurable, sustainable change in communities.' },
    { icon: <Eye className="w-6 h-6 text-primary" />, title: 'Vision', desc: 'Looking towards a future where every child thrives.' },
  ];

  return (
    <section id="about" className="relative bg-white pt-24 pb-32 -mt-10 rounded-t-[3rem] z-30">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-semibold tracking-wider uppercase text-sm mb-4"
          >
            Who We Are
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-charcoal mb-6"
          >
            Transforming Rural India Through <span className="font-serif text-primary font-normal italic">Education & Empowerment</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600"
          >
            The Waves Foundation and Academy is dedicated to breaking the cycle of poverty by providing quality education to rural and vulnerable children, while simultaneously empowering farmers and women to build self-sustaining communities.
          </motion.p>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={photo2}
              alt="Students in a classroom"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Target className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-3xl font-bold text-charcoal font-serif">Our Mission</h3>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                To ensure every rural child has access to quality education regardless of poverty or family circumstances, and to implement holistic community development programs that uplift entire villages.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Eye className="text-emerald w-6 h-6" />
                </div>
                <h3 className="text-3xl font-bold text-charcoal font-serif">Our Vision</h3>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                A transformed rural landscape where education is universal, agriculture is sustainable, and every individual has the opportunity to realize their full potential and contribute to society.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <div className="grid md:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-cream p-8 rounded-2xl hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-sm mb-6">
                {value.icon}
              </div>
              <h4 className="text-xl font-bold text-charcoal mb-3">{value.title}</h4>
              <p className="text-gray-600 leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
