import { useGalleriesLive } from 'firebase-section-content-sdk';
import { useMemo } from 'react';

const defaultImages = [
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1596766467364-77f59d5dc019?q=80&w=800&auto=format&fit=crop",
];

const Gallery = () => {
  const { data: galleries } = useGalleriesLive();

  const displayImages = useMemo(() => {
    // Find a gallery that likely corresponds to "Life in the Villages" or take the first one with images
    const targetGallery = galleries?.find(
      g => g.label.toLowerCase().includes('village') || g.label.toLowerCase().includes('life')
    ) || galleries?.find(g => g.images && g.images.length > 0);

    if (targetGallery && targetGallery.images && targetGallery.images.length > 0) {
      return targetGallery.images;
    }

    return defaultImages;
  }, [galleries]);

  return (
    <section id="gallery" className="py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-12 text-center">
          Life in the <span className="font-serif text-primary font-normal italic">Villages</span>
        </h2>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {displayImages.map((img, i) => (
            <div key={i} className="break-inside-avoid rounded-2xl overflow-hidden group">
              <img src={img} alt="Gallery" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;