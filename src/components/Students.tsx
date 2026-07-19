import photo2 from '../assets/images (2).jpeg';
import photo3 from '../assets/photo2.jpeg';
import photo4 from '../assets/pexels-ian-taylor-2156586581-37249876.jpg';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { useCardGroupsLive } from 'firebase-section-content-sdk';
import { useMemo } from 'react';

const defaultStories = [
  {
    name: 'Anjali, 12',
    village: 'Rampur, UP',
    image: photo2,
    quote: '"I want to be a doctor so no one in my village has to travel 50km for medicine."',
  },
  {
    name: 'Rahul, 15',
    village: 'Bhilwara, RJ',
    image: photo3,
    quote: '"With the scholarship, I am the first in my family to go to high school."',
  },
  {
    name: 'Meena, 10',
    village: 'Sundarbans, WB',
    image: photo4,
    quote: '"Learning on a computer makes me feel like I can connect to the whole world."',
  }
];

const Students = () => {
  const { data: cardGroups } = useCardGroupsLive();

  const { title, description, stories } = useMemo(() => {
    const group = cardGroups.find(
      g => g.label.toLowerCase().includes('student') || g.heading.toLowerCase().includes('student')
    );

    if (group && group.cards && group.cards.length > 0) {
      return {
        title: group.heading || 'Student Success Stories',
        description: group.description || 'Real stories of resilience, hope, and transformed lives. Your support makes this possible.',
        stories: group.cards.map((card, i) => ({
          name: card.heading || defaultStories[i % defaultStories.length].name,
          village: card.tag || defaultStories[i % defaultStories.length].village,
          image: card.image || defaultStories[i % defaultStories.length].image,
          quote: card.description || defaultStories[i % defaultStories.length].quote,
        }))
      };
    }

    return {
      title: 'Student Success Stories',
      description: 'Real stories of resilience, hope, and transformed lives. Your support makes this possible.',
      stories: defaultStories
    };
  }, [cardGroups]);

  // Highlight 'Success Stories' by default if title contains it
  const renderTitle = () => {
    if (title === 'Student Success Stories') {
      return (
        <>
          Student <span className="font-serif text-sky font-normal italic">Success Stories</span>
        </>
      );
    }
    return title;
  };

  return (
    <section id="students" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
            {renderTitle()}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl whitespace-pre-line">
            {description}
          </p>
        </div>
        <button className="bg-sky text-white px-8 py-4 rounded-full font-medium hover:bg-primary transition-colors flex items-center gap-2 whitespace-nowrap">
          Sponsor a Child <ArrowRight size={20} />
        </button>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-12 px-6 gap-8">
        {/* Spacer for alignment */}
        <div className="w-[calc((100vw-80rem)/2)] shrink-0 hidden xl:block"></div>
        
        {stories.map((story, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="w-[85vw] md:w-[600px] shrink-0 snap-center relative rounded-[2rem] overflow-hidden group shadow-xl"
          >
            <div className="aspect-[4/5] relative">
              <img 
                src={story.image} 
                alt={story.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent"></div>
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-20 h-20 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer hover:bg-white/40 transition-colors">
                  <Play className="text-white w-8 h-8 fill-white" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                <div className="inline-block px-4 py-1 rounded-full bg-sky/20 backdrop-blur-md border border-sky/30 text-sky text-sm font-semibold mb-4">
                  {story.village}
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">{story.name}</h3>
                <p className="text-xl text-gray-200 font-serif italic leading-relaxed whitespace-pre-line">
                  {story.quote}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
        
        {/* Spacer for alignment */}
        <div className="w-[calc((100vw-80rem)/2)] shrink-0 hidden xl:block"></div>
      </div>
    </section>
  );
};

export default Students;
