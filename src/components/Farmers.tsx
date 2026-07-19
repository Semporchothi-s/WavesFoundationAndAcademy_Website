import photo2 from '../assets/pexels-balljinder-singh-666149-1895114.jpg';
import photo3 from '../assets/photo4.jpeg';
import photo4 from '../assets/pexels-swastikarora-18012463.jpg';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf } from 'lucide-react';
import { useCardGroupsLive } from 'firebase-section-content-sdk';
import { useMemo } from 'react';

const defaultFarmers = [
  {
    name: 'Ram Singh',
    village: 'Vidarbha, MH',
    image: photo2,
    quote: '"With organic farming training, my yield doubled and my family\'s health improved. We are no longer in debt."',
    impact: 'Income increased by 120%'
  },
  {
    name: 'Lakshmi Devi',
    village: 'Anantapur, AP',
    image: photo3,
    quote: '"The solar water pump changed everything. Now I can grow crops year-round instead of waiting for rain."',
    impact: 'Year-round cultivation'
  },
  {
    name: 'Kisan Cooperative',
    village: 'Mandya, KA',
    image: photo4,
    quote: '"By pooling resources and bypassing middlemen, our whole village is prospering together."',
    impact: 'Collective bargaining power'
  }
];

const Farmers = () => {
  const { data: cardGroups } = useCardGroupsLive();

  const { title, description, farmers } = useMemo(() => {
    const group = cardGroups.find(
      g => g.label.toLowerCase().includes('farmer') || g.heading.toLowerCase().includes('farmer')
    );

    if (group && group.cards && group.cards.length > 0) {
      return {
        title: group.heading || 'Farmer Empowerment',
        description: group.description || 'Building agricultural resilience through modern techniques, fair trade, and community support.',
        farmers: group.cards.map((card, i) => ({
          name: card.heading || defaultFarmers[i % defaultFarmers.length].name,
          village: card.link || defaultFarmers[i % defaultFarmers.length].village, // Use link or something else for village if tag is used for impact
          image: card.image || defaultFarmers[i % defaultFarmers.length].image,
          quote: card.description || defaultFarmers[i % defaultFarmers.length].quote,
          impact: card.tag || defaultFarmers[i % defaultFarmers.length].impact,
        }))
      };
    }

    return {
      title: 'Farmer Empowerment',
      description: 'Building agricultural resilience through modern techniques, fair trade, and community support.',
      farmers: defaultFarmers
    };
  }, [cardGroups]);

  const renderTitle = () => {
    if (title === 'Farmer Empowerment') {
      return (
        <>
          Farmer <span className="font-serif text-emerald font-normal italic">Empowerment</span>
        </>
      );
    }
    return title;
  };

  return (
    <section id="farmers" className="py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
            {renderTitle()}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl whitespace-pre-line">
            {description}
          </p>
        </div>
        <button className="bg-emerald text-white px-8 py-4 rounded-full font-medium hover:bg-forest transition-colors flex items-center gap-2 whitespace-nowrap">
          Support a Farmer <ArrowRight size={20} />
        </button>
      </div>

      <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-12 px-6 gap-8">
        <div className="w-[calc((100vw-80rem)/2)] shrink-0 hidden xl:block"></div>
        
        {farmers.map((farmer, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="w-[85vw] md:w-[700px] shrink-0 snap-center bg-white rounded-[2rem] overflow-hidden flex flex-col md:flex-row shadow-xl"
          >
            <div className="md:w-1/2 aspect-square md:aspect-auto">
              <img 
                src={farmer.image} 
                alt={farmer.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald/10 text-emerald text-sm font-semibold mb-6 w-fit">
                <Leaf size={16} />
                {farmer.impact}
              </div>
              <h3 className="text-3xl font-bold text-charcoal mb-2">{farmer.name}</h3>
              <p className="text-gray-500 font-medium mb-6">{farmer.village}</p>
              <p className="text-xl text-gray-600 font-serif italic leading-relaxed whitespace-pre-line">
                {farmer.quote}
              </p>
            </div>
          </motion.div>
        ))}
        
        <div className="w-[calc((100vw-80rem)/2)] shrink-0 hidden xl:block"></div>
      </div>
    </section>
  );
};

export default Farmers;
