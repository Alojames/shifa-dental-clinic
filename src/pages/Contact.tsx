import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Globe, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold font-sans text-slate-900 mb-4 tracking-tight">Visit Our Clinic</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">We are conveniently located in Mannanchery, Alappuzha. Reach out to us for any queries or to book an appointment.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Cards */}
          <div className="space-y-6">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex gap-6 items-start">
              <div className="h-12 w-12 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center shrink-0">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Address</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Asiya Complex, Opposite Federal Bank, Schoolkavala, Mannanchery, Alappuzha, Kerala 688538
                </p>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex gap-6 items-start">
              <div className="h-12 w-12 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center shrink-0">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Contact Details</h3>
                <p className="text-slate-600 text-sm mb-1">📞 097452 25564</p>
                <p className="text-slate-600 text-sm">🌐 shifadent.com</p>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex gap-6 items-start">
              <div className="h-12 w-12 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center shrink-0">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Working Hours</h3>
                <p className="text-slate-600 text-sm mb-1">🕘 Monday – Saturday: 9:00 AM – 8:00 PM</p>
                <p className="text-slate-600 text-sm text-red-500 font-bold uppercase tracking-widest text-[10px]">❌ Sunday: Closed</p>
              </div>
            </div>
            
            <a 
                href="https://wa.me/919745225564"
                className="w-full bg-green-500 text-white p-6 rounded-3xl flex items-center justify-center gap-3 font-bold hover:bg-green-600 transition-all shadow-xl shadow-green-500/20"
            >
                <MessageCircle className="h-6 w-6" />
                Chat with us on WhatsApp
            </a>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-teal-900/5"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Send us a message</h2>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Your Name</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 focus:ring-2 focus:ring-teal-600 outline-hidden transition-all" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Email Address</label>
                <input type="email" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 focus:ring-2 focus:ring-teal-600 outline-hidden transition-all" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Message</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 focus:ring-2 focus:ring-teal-600 outline-hidden transition-all resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-teal-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-teal-700 transition-all">
                Send Message
                <Send className="h-5 w-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      
      {/* Map Placeholder */}
      <div className="mt-24 h-[400px] bg-slate-200 w-full relative">
         <div className="absolute inset-0 flex items-center justify-center bg-slate-100 text-slate-400 font-bold uppercase tracking-tight text-sm">
            <div className="text-center">
                <MapPin className="h-10 w-10 mx-auto mb-4 opacity-20" />
                Google Maps Embed Will Appear Here
            </div>
         </div>
      </div>
    </div>
  );
}
