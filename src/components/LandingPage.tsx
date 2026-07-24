import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Story from './Story';
import Programs from './Programs';
import Impact from './Impact';
import Students from './Students';
import Farmers from './Farmers';
// import IndiaMap from './IndiaMap';
// import Transparency from './Transparency';
import Gallery from './Gallery';
import Volunteer from './Volunteer';
import CSR from './CSR';
import News from './News';
import FAQ from './FAQ';
// import Contact from './Contact';
import Footer from './Footer';

import SEO from './SEO';

function LandingPage() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    
    return () => {
      lenis.destroy();
    }
  }, []);

  return (
    <div className="min-h-screen bg-cream text-charcoal selection:bg-primary selection:text-white">
      <SEO />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Story />
        <Programs />
        <Impact />
        <Students />
        <Farmers />
        {/* <IndiaMap /> */}
        {/* <Transparency /> */}
        <Gallery />
        <Volunteer />
        <CSR />
        <News />
        <FAQ />
        {/* <Contact /> */}
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage;
