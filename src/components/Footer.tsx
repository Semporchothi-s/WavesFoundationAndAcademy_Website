
import logo from '../assets/logo.jpeg';
import contactInfo from '../config.json';

const Footer = () => (
  <footer className="bg-black text-white py-12 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Waves Foundation and Academy" className="h-10 w-auto rounded-full" />
          <span className="font-bold text-lg tracking-tight">Waves Foundation and Academy</span>
        </div>
        <div className="text-sm text-gray-400">
          <p>Email: {contactInfo.email}</p>
          <p>Mobile: {contactInfo.mobile}</p>
          <p>Address: {contactInfo.address}</p>
        </div>
      </div>
      <div className="flex flex-col items-center md:items-end gap-4">
        <div className="text-sm text-gray-500">© 2026 Waves Foundation and Academy. All rights reserved.</div>
        <div className="flex gap-4">
          <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;