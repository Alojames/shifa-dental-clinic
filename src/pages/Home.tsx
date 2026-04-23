import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import AboutSection from '../components/AboutSection';
import TestimonialsSection from '../components/TestimonialsSection';
import BookingForm from '../components/BookingForm';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Globe, ArrowRight } from 'lucide-react';
import { BLOGS } from '../constants/data';

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      
      {/* Local SEO / Trust Section */}
      <section className="py-12 bg-white relative z-20 -mt-10 mb-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-[2rem] shadow-2xl border border-slate-100 p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex gap-4 items-center">
              <div className="h-12 w-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                 <MapPin className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Location</p>
                <p className="text-sm font-bold text-slate-900">Mannanchery, Alappuzha</p>
              </div>
            </div>
            <div className="flex gap-4 items-center">
              <div className="h-12 w-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                 <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Emergency</p>
                <p className="text-sm font-bold text-slate-900">097452 25564</p>
              </div>
            </div>
            <div className="flex gap-4 items-center">
              <div className="h-12 w-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                 <Clock className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Open Hours</p>
                <p className="text-sm font-bold text-slate-900">Mon - Sat: 9am - 8pm</p>
              </div>
            </div>
            <div className="flex gap-4 items-center">
              <div className="h-12 w-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                 <Globe className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Website</p>
                <p className="text-sm font-bold text-slate-900">shifadent.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutSection />

      {/* Clinic Gallery Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 mb-4 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest"
            >
              Our Facility
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              A Glimpse Into Shifa Dental Clinic
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFhfrpbmmBRuQhaxdpqkh_RyZ3oohFtW-v_ZKVPl-saZh3iJhpeHy3md4swH5Tef1nfREq1CMLO3AD7XJvFxTI2eWzOluyH9qRS2xIZs8S25wRyc_VsLFaCu_rndRU2m7M-uC80=s1360-w1360-h1020-rw",
                title: "Waiting Area",
                desc: "Comfortable environment"
              },
              {
                url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGszlYR_cnX-LezTGdOnnggaWDsww5whOVSlETeXRaJC4JmbH98Jx4hbixKk_j5rB6cHrFhelFCErr78aCVTVAuas01hB3w6mCDTlpbn1ubd0VPUgH3_0rGDtBJHQkSBnPbSDI=s1360-w1360-h1020-rw",
                title: "Consultation",
                desc: "Modern technology"
              },
              {
                url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEY1qNmQkUBz9k2hX0qpXR2CGnV-gV2NjBJ2mhBNJ1sZ2qHitBl0DwxvpftnkAetjxzuPO7A_s7uW1hLFxPGrWkWdFxu6YTRqOXiE6TeaURqC1vlVi5vLu-tB5r5PkfgJrcSdc8x5L3Haxc=s1360-w1360-h1020-rw",
                title: "Operatory Room",
                desc: "Painless treatment"
              },
              {
                url: "https://lh3.googleusercontent.com/p/AF1QipP0_hYcsMN01w2cec6cz72rbK2zU0KTDN45M2nS=s1360-w1360-h1020-rw",
                title: "Clinic Entrance",
                desc: "Welcome to Shifa Dental"
              },
              {
                url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAG0no364I4PqYN1FWce9_IC7Biql9ROGOsflGB8XVL5mo2z166Zmdgp5eeFnvSro-CCnvXj0_3j-zK-fCfw7-jfVvRshzitfJd8bClzFNv8mSpv81VXN3jgsTlHrLpDgGKG1KXQEU0N-F0=s1360-w1360-h1020-rw",
                title: "Sterilization Area",
                desc: "Highest safety standards"
              },
              {
                url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAH06n3B1hDT8V3jl0Vf73TYknMYBrUoovFopbAlv6hzi5GmJ2_wsYUaXVizO5ROGhBKMzbLlMfFAqydX_-Zhwht8KCnl2FrnOHC8_e5sKW3g1NZ6SmQFlUUQbnM2-bGu-AXjeL7=s1360-w1360-h1020-rw",
                title: "Advanced Facilities",
                desc: "Equipped for excellence"
              }
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative rounded-[3rem] overflow-hidden shadow-xl aspect-[4/5] group"
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 p-8 bg-linear-to-t from-black/80 to-transparent">
                  <p className="text-white font-bold text-lg">{img.title}</p>
                  <p className="text-white/80 text-sm">{img.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Home SEO Boost Content */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
           >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Best Dental Clinic in Alappuzha</h2>
              <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
                   <p>Looking for the best dental clinic in Alappuzha? <strong>Shifa Multispeciality Dental Clinic</strong> in Mannanchery is trusted by hundreds of patients for painless, advanced, and affordable dental treatments.</p>
                   <p>With a 5.0-star rating and 200+ happy patients, our clinic is known for delivering high-quality care using modern technology in a safe and hygienic environment. If you’re searching for a dentist near Mannanchery or Alappuzha, Shifa Dental Clinic is your go-to destination for complete oral care.</p>
              </div>
              <div className="mt-12 flex flex-wrap justify-center gap-6">
                   {['Root Canal Specialist', 'Smile Designing', 'Dental Implants', 'Braces & Aligners'].map(spec => (
                       <div key={spec} className="flex items-center gap-3 font-bold text-slate-700 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
                           <div className="h-2 w-2 rounded-full bg-teal-600" />
                           {spec}
                       </div>
                   ))}
              </div>
           </motion.div>
        </div>
      </section>

      <ServicesSection />
      
      {/* Blog / Resources Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Dental Care Resources</h2>
                <p className="text-slate-600">Expert tips and guides for your oral health.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {BLOGS.map((blog, i) => (
                    <motion.div 
                        key={i}
                        whileHover={{ y: -5 }}
                        className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100"
                    >
                        <h4 className="text-xl font-bold text-slate-900 mb-6">{blog.title}</h4>
                        <ul className="space-y-3 mb-8">
                            {blog.points.map((point, j) => (
                                <li key={j} className="flex items-start gap-3 text-slate-600">
                                    <div className="h-5 w-5 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center shrink-0 mt-0.5">
                                        <ArrowRight className="h-3 w-3" />
                                    </div>
                                    <span className="text-sm">{point}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-sm font-bold text-teal-600">{blog.cta}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      <TestimonialsSection />
      <BookingForm />
    </div>
  );
}
