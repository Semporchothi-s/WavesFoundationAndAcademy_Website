import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Story from './components/Story';
import Programs from './components/Programs';
import Impact from './components/Impact';
import Students from './components/Students';
import Farmers from './components/Farmers';
import IndiaMap from './components/IndiaMap';
import Transparency from './components/Transparency';
import Gallery from './components/Gallery';
import Volunteer from './components/Volunteer';
import CSR from './components/CSR';
import News from './components/News';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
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
      <Navbar />
      <main>
        <Hero />
        <About />
        <Story />
        <Programs />
        <Impact />
        <Students />
        <Farmers />
        <IndiaMap />
        <Transparency />
        <Gallery />
        <Volunteer />
        <CSR />
        <News />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App;
