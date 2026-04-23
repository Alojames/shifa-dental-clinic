import { motion } from 'motion/react';
import { SERVICES } from '../constants/data';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ServicesSection() {
  return (
    <section className="py-24 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-4 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest"
          >
            Modern Treatments
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Complete Dental Care for Your Smile
          </h2>
          <p className="text-slate-600 leading-relaxed">
            We provide a wide range of modern dental treatments tailored for every patient, using state-of-the-art technology and pain-free techniques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-teal-100 hover:shadow-2xl hover:shadow-teal-600/5 transition-all"
            >
              <div className="h-16 w-16 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:bg-teal-600 transition-colors">
                <service.icon className="h-8 w-8 text-teal-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                {service.description}
              </p>
              <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-100">
                <Link 
                  to={service.path || `/services/${service.id}`}
                  className="text-teal-600 font-bold text-xs uppercase tracking-wider hover:text-teal-700 active:scale-95 transition-all"
                >
                  Learn More
                </Link>
                <a 
                  href="#booking"
                  className="bg-teal-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-teal-700 transition-all shadow-sm active:scale-95"
                >
                  Book Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <Link 
                to="/services" 
                className="px-8 py-4 border-2 border-teal-600 text-teal-600 rounded-full font-bold hover:bg-teal-600 hover:text-white transition-all inline-block"
            >
                View All Services
            </Link>
        </div>
      </div>
    </section>
  );
}
