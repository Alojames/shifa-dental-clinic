import { motion } from 'motion/react';
import { useState, FormEvent } from 'react';
import { Calendar, Phone, User, Stethoscope, MessageCircle, Send } from 'lucide-react';

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="py-24 bg-slate-900" id="appointment">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-12 rounded-[3rem] shadow-2xl"
          >
            <div className="h-20 w-20 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <Send className="h-10 w-10" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Thank You!</h2>
            <p className="text-slate-600 mb-8 max-w-sm mx-auto">
                Your appointment request has been received. Our team will contact you shortly to confirm the scheduled time.
            </p>
            <button 
                onClick={() => setSubmitted(false)}
                className="bg-teal-600 text-white px-8 py-4 rounded-full font-bold"
            >
                Send Another Request
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-slate-900 overflow-hidden relative" id="appointment">
      {/* Visual elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#0f766e_0%,transparent_50%)] opacity-30" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-teal-500/10 text-teal-400 text-xs font-bold uppercase tracking-widest border border-teal-500/20">
              Schedule Your Visit
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Book Your Appointment Today
            </h2>
            <p className="text-teal-400 font-bold mb-8 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              Limited slots available – Book now to avoid waiting.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-lg">
              Take the first step towards a healthier and brighter smile. Schedule your visit with our expert dental team today. <strong>Specialists available for consultation.</strong>
            </p>
            
            <div className="space-y-6">
                <a href="tel:09745225564" className="flex items-center gap-4 group">
                    <div className="h-12 w-12 rounded-2xl bg-teal-600/20 flex items-center justify-center text-teal-500 group-hover:bg-teal-600 group-hover:text-white transition-all">
                        <Phone className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-widest font-bold text-slate-500">Call Us Directly</p>
                        <p className="text-xl font-bold text-white">097452 25564</p>
                    </div>
                </a>
                <a href="https://wa.me/919745225564" className="flex items-center gap-4 group">
                    <div className="h-12 w-12 rounded-2xl bg-teal-600/20 flex items-center justify-center text-teal-500 group-hover:bg-green-500 group-hover:text-white transition-all">
                        <MessageCircle className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-widest font-bold text-slate-500">Fast Response</p>
                        <p className="text-xl font-bold text-white">Chat on WhatsApp</p>
                    </div>
                </a>
            </div>
          </div>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-2xl relative"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Full Name</label>
                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input 
                            required
                            type="text" 
                            placeholder="John Doe"
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-hidden focus:ring-2 focus:ring-teal-600 focus:bg-white transition-all text-slate-900 placeholder:text-slate-400"
                        />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Phone Number</label>
                    <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input 
                            required
                            type="tel" 
                            placeholder="+91 00000 00000"
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-hidden focus:ring-2 focus:ring-teal-600 focus:bg-white transition-all text-slate-900 placeholder:text-slate-400"
                        />
                    </div>
                  </div>
               </div>

               <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Treatment Required</label>
                  <div className="relative">
                      <Stethoscope className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <select className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-hidden focus:ring-2 focus:ring-teal-600 focus:bg-white transition-all text-slate-900 appearance-none cursor-pointer">
                        <option>Smile Designing</option>
                        <option>Root Canal Treatment</option>
                        <option>Dental Implants</option>
                        <option>Braces & Aligners</option>
                        <option>Teeth Whitening</option>
                        <option>Other Treatment</option>
                      </select>
                  </div>
               </div>

               <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Preferred Date</label>
                  <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input 
                        type="date" 
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-hidden focus:ring-2 focus:ring-teal-600 focus:bg-white transition-all text-slate-900"
                      />
                  </div>
               </div>

               <button className="w-full bg-teal-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-teal-700 hover:shadow-xl hover:shadow-teal-600/20 transition-all flex items-center justify-center gap-3">
                  Book Now
                  <Send className="h-5 w-5" />
               </button>
               
               <p className="text-center text-xs font-medium text-slate-400 uppercase tracking-widest pt-2">
                  Painless Experience Guaranteed
               </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
