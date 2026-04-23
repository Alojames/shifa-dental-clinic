import { Stethoscope, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="text-4xl font-logo text-gold leading-none">Shifa</span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-white uppercase mt-1">Dental Clinic</span>
            </Link>
            <p className="text-sm leading-relaxed">
              World-class dental treatment with a gentle touch in Alappuzha. Advanced, painless, and affordable care you can trust.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-teal-500 transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-teal-500 transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-teal-500 transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-teal-500">Home</Link></li>
              <li><Link to="/about" className="hover:text-teal-500">About Us</Link></li>
              <li><Link to="/services" className="hover:text-teal-500">Our Services</Link></li>
              <li><Link to="/contact" className="hover:text-teal-500">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-6">Services</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/services/smile-designing" className="hover:text-teal-500">Smile Designing</Link></li>
              <li><Link to="/services/root-canal" className="hover:text-teal-500">Root Canal</Link></li>
              <li><Link to="/services/dental-implants" className="hover:text-teal-500">Dental Implants</Link></li>
              <li><Link to="/services/orthodontics" className="hover:text-teal-500">Braces & Aligners</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6">Find Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-teal-500 shrink-0" />
                <span>Asiya Complex, Schoolkavala, Mannanchery, Alappuzha, 688538</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 text-teal-500 shrink-0" />
                <span>097452 25564</span>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 text-teal-500 shrink-0" />
                <span>info@shifadent.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium uppercase tracking-widest text-slate-500">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p>Shifa Multispeciality Dental Clinic © {currentYear}. All Rights Reserved.</p>
            <p className="normal-case tracking-normal italic text-slate-600">Designed to help patients easily book appointments and access quality dental care in Alappuzha.</p>
          </div>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
