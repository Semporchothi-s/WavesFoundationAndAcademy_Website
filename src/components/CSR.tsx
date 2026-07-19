import { useCardGroupsLive } from 'firebase-section-content-sdk';
import { useMemo } from 'react';

const defaultPartnerships = [
  {
    title: 'Village Adoption',
    description: 'Holistic development of a single village over 3-5 years.'
  },
  {
    title: 'School Sponsorship',
    description: 'Fund infrastructure, digital labs, and teachers for one school.'
  },
  {
    title: 'Impact Reporting',
    description: 'Receive detailed ESG-compliant impact metrics and stories.'
  }
];

const CSR = () => {
  const { data: cardGroups } = useCardGroupsLive();

  const { title, description, partnerships } = useMemo(() => {
    const group = cardGroups.find(
      g => g.label.toLowerCase().includes('csr') || g.heading.toLowerCase().includes('csr')
    );

    if (group && group.cards && group.cards.length > 0) {
      return {
        title: group.heading || 'CSR Partnerships',
        description: group.description || 'Partner with us to fulfill your Corporate Social Responsibility goals. Adopt a village, sponsor a school, or organize corporate volunteering days.',
        partnerships: group.cards.map((card, i) => ({
          title: card.heading || defaultPartnerships[i % defaultPartnerships.length].title,
          description: card.description || defaultPartnerships[i % defaultPartnerships.length].description
        }))
      };
    }

    return {
      title: 'CSR Partnerships',
      description: 'Partner with us to fulfill your Corporate Social Responsibility goals. Adopt a village, sponsor a school, or organize corporate volunteering days.',
      partnerships: defaultPartnerships
    };
  }, [cardGroups]);

  const renderTitle = () => {
    if (title === 'CSR Partnerships') {
      return (
        <>
          CSR <span className="font-serif text-primary font-normal italic">Partnerships</span>
        </>
      );
    }
    return title;
  };

  return (
    <section id="csr" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-charcoal mb-6">
          {renderTitle()}
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 whitespace-pre-line">
          {description}
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {partnerships.map((partner, idx) => (
            <div key={idx} className="p-8 border border-gray-100 rounded-3xl bg-cream shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-charcoal">{partner.title}</h3>
              <p className="text-gray-500 whitespace-pre-line">{partner.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CSR;