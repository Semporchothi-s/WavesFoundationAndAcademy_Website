import photo2 from '../assets/pexels-ian-taylor-2156586581-37249876.jpg';
import photo3 from '../assets/pexels-shootsaga-31447794.jpg';
import photo4 from '../assets/pexels-alex-jaison-1690209427-29039798.jpg';
import photo5 from '../assets/pexels-pixabay-159632.jpg';
import photo6 from '../assets/pexels-debphotography-19766089.jpg';
import { motion } from 'framer-motion';
import { BookOpen, Sprout, GraduationCap, Users, Stethoscope } from 'lucide-react';

const programsList = [
  {
    id: 'education',
    title: 'Rural Education',
    icon: <BookOpen className="w-8 h-8" />,
    image: photo2,
    description: 'Providing free, high-quality education to children in remote villages, building schools, and training local teachers to create self-sustaining educational ecosystems.',
    stats: '50+ Schools Built'
  },
  {
    id: 'scholarships',
    title: 'Scholarships',
    icon: <GraduationCap className="w-8 h-8" />,
    image: photo3,
    description: 'Awarding merit and need-based scholarships to ensure talented students can pursue higher education without financial burden.',
    stats: '2,000+ Scholarships Awarded'
  },
  {
    id: 'farmers',
    title: 'Farmer Development',
    icon: <Sprout className="w-8 h-8" />,
    image: photo4,
    description: 'Equipping farmers with modern, sustainable agricultural techniques, providing access to better seeds, and connecting them to fair markets.',
    stats: '850+ Farmers Trained'
  },
  {
    id: 'women',
    title: 'Women\'s Empowerment',
    icon: <Users className="w-8 h-8" />,
    image: photo5,
    description: 'Fostering financial independence through vocational training, micro-loans, and self-help groups for rural women.',
    stats: '1,500+ Women Entrepreneurs'
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    icon: <Stethoscope className="w-8 h-8" />,
    image: photo6,
    description: 'Organizing regular medical camps, providing essential medicines, and raising health awareness in communities with zero medical infrastructure.',
    stats: '150+ Medical Camps'
  }
];

const Programs = () => {
  return (
    <section id="programs" className="bg-cream py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 relative">
          
          {/* Sticky Left Navigation / Header */}
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold text-charcoal mb-6"
              >
                Our <span className="font-serif text-emerald font-normal italic">Programs</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-gray-600 mb-10"
              >
                We take a holistic approach to community development, addressing the interconnected challenges of poverty, education, and health.
              </motion.p>

              <div className="hidden lg:flex flex-col gap-4">
                {programsList.map((prog, idx) => (
                  <a 
                    key={idx} 
                    href={`#${prog.id}`}
                    className="text-lg font-medium text-gray-400 hover:text-emerald transition-colors flex items-center gap-4"
                  >
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-charcoal">
                      {idx + 1}
                    </div>
                    {prog.title}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Scrolling Cards on Right */}
          <div className="lg:w-2/3 space-y-16 lg:space-y-32 pb-32">
            {programsList.map((prog, idx) => (
              <motion.div 
                id={prog.id}
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -10, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}
                className="bg-white rounded-[2rem] overflow-hidden shadow-xl transition-shadow duration-300"
              >
                <div className="h-64 md:h-96 w-full relative overflow-hidden group">
                  <img 
                    src={prog.image} 
                    alt={prog.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl text-emerald">
                    {prog.icon}
                  </div>
                </div>
                <div className="p-8 md:p-12">
                  <h3 className="text-3xl font-bold text-charcoal mb-4">{prog.title}</h3>
                  <p className="text-xl text-gray-600 leading-relaxed mb-8">
                    {prog.description}
                  </p>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-8">
                    <div>
                      <div className="text-sm text-gray-400 uppercase tracking-wider font-semibold mb-1">Impact</div>
                      <div className="text-2xl font-bold text-emerald">{prog.stats}</div>
                    </div>
                    <button className="bg-charcoal text-white px-6 py-3 rounded-full font-medium hover:bg-emerald transition-colors">
                      Learn More
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Programs;
