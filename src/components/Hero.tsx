import { motion } from 'motion/react';
import { ArrowRight, MessageCircle, Star, ShieldCheck, Clock, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Image - Close up of dental work as requested */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://lh3.googleusercontent.com/gps-cs-s/APNQkAFhfrpbmmBRuQhaxdpqkh_RyZ3oohFtW-v_ZKVPl-saZh3iJhpeHy3md4swH5Tef1nfREq1CMLO3AD7XJvFxTI2eWzOluyH9qRS2xIZs8S25wRyc_VsLFaCu_rndRU2m7M-uC80=s1360-w1360-h1020-rw")',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-2xl bg-white/30 backdrop-blur-[2px] p-8 sm:p-0 rounded-3xl sm:rounded-none">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-8">
              <Star className="h-3.5 w-3.5 fill-teal-500 text-teal-500" />
              Alappuzha's Most Trusted Dental Clinic
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.05] mb-8 tracking-tight">
              Your Smile, <br />
              <span className="text-teal-600 italic">Our Priority</span>
            </h1>
            
            <p className="text-xl text-slate-700 mb-10 leading-relaxed max-w-lg">
              Expert dental care in a comfortable, <br className="hidden sm:block" />
              caring environment. Experience the best at Shifa Dental.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 mb-14">
              <a 
                href="#appointment"
                className="bg-teal-600 text-white px-10 py-5 rounded-full font-bold hover:bg-teal-700 transition-all shadow-2xl shadow-teal-600/30 flex items-center justify-center gap-2 text-lg active:scale-95"
              >
                Book an Appointment
                <ArrowRight className="h-5 w-5" />
              </a>
              <a 
                href="https://wa.me/919745225564"
                className="bg-white/80 backdrop-blur-sm text-slate-900 border border-slate-200 px-10 py-5 rounded-full font-bold hover:bg-white transition-all flex items-center justify-center gap-2 text-lg shadow-lg active:scale-95"
              >
                <MessageCircle className="h-5 w-5 text-green-500" />
                Chat Now
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-8 pt-10 border-t border-slate-200/50">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-2 font-bold text-slate-900">5.0 Google Rating</span>
              </div>
              <div className="h-6 w-[1px] bg-slate-200 hidden sm:block" />
              <div className="flex items-center gap-2 text-slate-600 font-medium">
                <ShieldCheck className="h-5 w-5 text-teal-600" />
                Advanced Painless Technology
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Floating Card (similar type to badges in prev design) */}
      <motion.div 
         animate={{ y: [0, -15, 0] }}
         transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
         className="absolute right-20 top-1/4 hidden xl:flex bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/50 items-center gap-4 z-20"
      >
        <div className="h-12 w-12 rounded-2xl bg-teal-600 flex items-center justify-center text-white">
          <Clock className="h-6 w-6" />
        </div>
        <div>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Available Now</p>
          <p className="font-bold text-slate-900">9:00 AM - 8:00 PM</p>
        </div>
      </motion.div>
    </section>
  );
}
