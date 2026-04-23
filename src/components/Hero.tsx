import { motion } from 'motion/react';
import { ArrowRight, MessageCircle, Star, ShieldCheck, UserCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-bl from-teal-50 to-transparent -z-0 opacity-50" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-medical-light rounded-full blur-3xl opacity-60 -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-teal-100/50 border border-teal-200 text-teal-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Sparkles className="h-4 w-4 text-teal-600" />
              Alappuzha's Most Recommended Clinic
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              Pain-Free Dental Care in Alappuzha – <span className="text-teal-600">Trusted by 200+ Happy Patients</span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-xl">
              Advanced treatments, experienced doctors, and a comfortable experience at Shifa Multispeciality Dental Clinic.
            </p>

            {/* Trust Markers */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                <div className="text-xs font-bold text-slate-800 leading-tight">5.0 Google Rating<br /><span className="text-slate-400 font-normal">(214 Reviews)</span></div>
              </div>
              <div className="flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-teal-600" />
                <div className="text-xs font-bold text-slate-800 leading-tight">Experienced<br /><span className="text-slate-400 font-normal">Doctors</span></div>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-teal-600" />
                <div className="text-xs font-bold text-slate-800 leading-tight">Advanced<br /><span className="text-slate-400 font-normal">Technology</span></div>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-teal-600" />
                <div className="text-xs font-bold text-slate-800 leading-tight">Patient<br /><span className="text-slate-400 font-normal">Satisfaction</span></div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#booking"
                className="bg-teal-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-teal-700 transition-all shadow-premium flex items-center justify-center gap-2 text-lg"
              >
                Book Appointment
                <ArrowRight className="h-5 w-5" />
              </a>
              <a 
                href="https://wa.me/919745225564"
                className="bg-green-500 text-white px-8 py-4 rounded-2xl font-bold hover:bg-green-600 transition-all shadow-lg flex items-center justify-center gap-2 text-lg"
              >
                <MessageCircle className="h-6 w-6" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-premium border-8 border-white aspect-[4/5] lg:aspect-square group">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000" 
                alt="Professional Dental Care" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-teal-900/10 mix-blend-multiply" />
            </div>
            
            {/* Achievement Card */}
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-premium border border-slate-100 z-20 flex items-center gap-4"
            >
              <div className="h-12 w-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 font-bold text-xl">
                214+
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Happy Patients</p>
                <div className="flex text-amber-400">
                  {[1,2,3,4,5].map(i => <Star key={i} className="h-3 w-3 fill-amber-400" />)}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
