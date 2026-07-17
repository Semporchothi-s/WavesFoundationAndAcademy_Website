import logo from '../assets/logo.jpeg';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Heart } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Impact', href: '#impact' },
    { name: 'Stories', href: '#students' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex items-center justify-between rounded-full px-6 py-3 transition-all duration-300 ${isScrolled ? 'bg-glass-dark' : 'bg-transparent'
          }`}>
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 z-50">
            {/* The user can replace this with their actual logo in src/assets */}
            <img src={logo} alt="Waves Foundation and Academy" className="h-12 w-auto rounded-full" />
            <span className={`font-bold text-lg tracking-tight ${isScrolled ? 'text-white' : 'text-white drop-shadow-md'}`}>
              Waves Foundation and Academy
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium hover:text-primary transition-colors ${isScrolled ? 'text-gray-300' : 'text-white drop-shadow-md'
                  }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-full font-medium text-sm transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg shadow-primary/30">
              <Heart size={16} />
              Donate Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden z-50 ${isScrolled || mobileMenuOpen ? 'text-white' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-0 left-0 right-0 h-screen bg-charcoal/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-serif text-white hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-primary text-white px-8 py-3 rounded-full font-medium text-lg mt-4 flex items-center gap-2">
            <Heart size={20} />
            Donate Now
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
