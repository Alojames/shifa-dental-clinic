import { motion } from 'motion/react';
import { Phone, MessageCircle, Menu, X, Stethoscope } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Reviews', path: '/#reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="text-3xl font-logo text-gold leading-none">Shifa</span>
              <span className="text-[9px] font-bold tracking-[0.2em] text-slate-400 uppercase">Dental Clinic</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-teal-600 ${location.pathname === link.path ? 'text-teal-600' : 'text-slate-600'}`}
              >
                {link.name}
              </Link>
            ))}
            <a 
              href="https://wa.me/919745225564?text=Hi, I would like to book an appointment at Shifa Multispeciality Dental Clinic."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-teal-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-teal-700 transition-all flex items-center gap-2 shadow-lg shadow-teal-600/20"
            >
              <MessageCircle className="h-4 w-4" />
              Book Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-1">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-slate-600 hover:text-teal-600 hover:bg-teal-50 rounded-xl"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 px-3">
            <a 
              href="tel:09745225564"
              className="w-full bg-teal-600 text-white p-4 rounded-xl flex justify-center items-center gap-2 font-bold"
            >
              <Phone className="h-5 w-5" />
              Call 097452 25564
            </a>
          </div>
        </div>
      </motion.div>
    </nav>
  );
}
