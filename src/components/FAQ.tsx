import { useFAQsLive } from 'firebase-section-content-sdk';

const defaultFaqs = [
  { question: 'Is my donation tax-deductible?', answer: 'Yes, all donations are 100% tax-deductible under section 80G of the Income Tax Act.' },
  { question: 'Can I sponsor a specific child?', answer: 'Yes, our Child Sponsorship program allows you to connect with and support a specific childs education.' },
  { question: 'How is the foundation funded?', answer: 'We rely on individual donations, corporate CSR partnerships, and grants. Private donors cover our overhead.' }
];

const FAQ = () => {
  const { data: faqs } = useFAQsLive();
  const displayFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-charcoal mb-12 text-center">Frequently Asked <span className="font-serif text-primary italic">Questions</span></h2>
        <div className="space-y-6">
          {displayFaqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-100 pb-6">
              <h4 className="text-lg font-bold text-charcoal mb-2">{faq.question}</h4>
              <p className="text-gray-600 whitespace-pre-line">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;