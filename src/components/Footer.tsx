import React from 'react';
import logo from '../assets/logo.jpeg';

const Footer = () => (
  <footer className="bg-black text-white py-12 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2">
        <img src={logo} alt="Wave Foundation Academy" className="h-10 w-auto rounded-full" />
        <span className="font-bold text-lg tracking-tight">Wave Foundation Academy</span>
      </div>
      <div className="text-sm text-gray-500">© 2026 Wave Foundation Academy. All rights reserved.</div>
      <div className="flex gap-4">
        <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
      </div>
    </div>
  </footer>
);

export default Footer;