import photo2 from '../assets/photo6.jpeg';
import photo3 from '../assets/pexels-112-uttar-pradesh-2709195-14076258.jpg';
import photo4 from '../assets/images (1).jpeg';
import photo5 from '../assets/photo3.jpeg';
import { motion } from 'framer-motion';
import { useSectionsLive } from 'firebase-section-content-sdk';
import { useMemo } from 'react';

const defaultProblems = [
  {
    label: '01',
    title: 'Poverty Cycle',
    description: 'Millions of rural families are trapped in a generational cycle of poverty, unable to afford basic education for their children.',
    image: photo2
  },
  {
    label: '02',
    title: 'School Dropouts',
    description: 'Financial pressure forces many children to leave school early to work in fields, abandoning their dreams and potential.',
    image: photo3
  },
  {
    label: '03',
    title: 'Digital Divide',
    description: 'Without access to technology and digital literacy, rural students are increasingly left behind in a modernized world.',
    image: photo4
  },
  {
    label: '04',
    title: 'Farmer Challenges',
    description: 'Unpredictable weather and lack of modern resources keep small-scale farmers in constant debt and struggle.',
    image: photo5
  }
];

const Story = () => {
  const { data: sections } = useSectionsLive();

  const dynamicProblems = useMemo(() => {
    return defaultProblems.map(defaultProblem => {
      const sectionData = sections.find(s => s.label === defaultProblem.label);
      if (sectionData) {
        return {
          title: sectionData.heading || defaultProblem.title,
          description: sectionData.content1 || defaultProblem.description,
          image: sectionData.image || defaultProblem.image
        };
      }
      return defaultProblem;
    });
  }, [sections]);

  return (
    <section id="story" className="py-32 bg-charcoal text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Why We <span className="font-serif text-sky font-normal italic">Exist</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400"
          >
            The harsh realities facing rural communities demand immediate, sustainable action. We cannot look away.
          </motion.p>
        </div>

        <div className="space-y-32">
          {dynamicProblems.map((problem, index) => (
            <div key={index} className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-200px" }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2"
              >
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative group">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img 
                    src={problem.image} 
                    alt={problem.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-200px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full md:w-1/2 space-y-6"
              >
                <div className="text-sky/50 text-6xl font-serif italic mb-4 opacity-50">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <h3 className="text-3xl md:text-5xl font-bold">{problem.title}</h3>
                <p className="text-xl text-gray-400 leading-relaxed whitespace-pre-line">
                  {problem.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Story;
