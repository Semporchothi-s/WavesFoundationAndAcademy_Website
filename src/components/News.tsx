import { useEventsLive } from 'firebase-section-content-sdk';
import { useMemo } from 'react';

const defaultEvents = [
  {
    tag: 'Upcoming',
    title: 'Annual Medical Camp - Rampur',
    eventDate: 'August 15, 2026',
    image: 'https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?q=80&w=200&auto=format&fit=crop'
  },
  {
    tag: 'Latest News',
    title: '50th Solar Pump Installed!',
    eventDate: 'July 10, 2026',
    image: 'https://images.unsplash.com/photo-1595822538166-568ebba63f69?q=80&w=200&auto=format&fit=crop'
  }
];

const News = () => {
  const { data: events, loading } = useEventsLive();

  const activeEvents = useMemo(() => {
    // Filter out inactive events
    const validEvents = events?.filter(e => e.isActive !== false) || [];
    
    if (validEvents.length > 0) {
      return validEvents.map(e => ({
        tag: e.tag,
        title: e.title,
        eventDate: e.eventDate,
        image: e.image || 'https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?q=80&w=200&auto=format&fit=crop'
      }));
    }
    
    return defaultEvents;
  }, [events]);

  return (
    <section id="news" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-charcoal mb-8 text-center">News & <span className="font-serif text-orange italic">Events</span></h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {activeEvents.slice(0, 2).map((event, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-6 items-center">
              <div className="w-24 h-24 bg-gray-200 rounded-xl shrink-0 overflow-hidden">
                <img src={event.image} alt="Event" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className={`text-sm font-semibold mb-1 ${event.tag.toLowerCase().includes('news') ? 'text-emerald' : 'text-primary'}`}>
                  {event.tag}
                </div>
                <h4 className="text-lg font-bold text-charcoal">{event.title}</h4>
                <p className="text-sm text-gray-500 mt-2">{event.eventDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;