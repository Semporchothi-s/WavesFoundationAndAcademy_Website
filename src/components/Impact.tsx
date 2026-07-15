// import CountUp from 'react-countup';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { label: 'Children Supported', value: 12500, suffix: '+' },
  { label: 'Schools Built', value: 54, suffix: '' },
  { label: 'Scholarships', value: 2400, suffix: '+' },
  { label: 'Villages Transformed', value: 120, suffix: '' },
  { label: 'Farmers Empowered', value: 850, suffix: '+' },
  { label: 'Women Trained', value: 1500, suffix: '+' },
  { label: 'Volunteers', value: 300, suffix: '+' },
  { label: 'Meals Served', value: 500000, suffix: '+' },
];

const Impact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="impact" className="py-32 bg-primary text-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="font-serif text-golden font-normal italic">Measurable</span> Impact
          </h2>
          <p className="text-xl text-blue-100">
            Transparency and tangible results are at the core of everything we do.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-serif">
                {isInView ? (
                  stat.value
                ) : (
                  "0"
                )}
                {stat.suffix}
              </div>
              <div className="text-blue-200 uppercase tracking-wider font-medium text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;
