import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function AboutSection() {
  const highlights = [
    "5000+ Happy Patients",
    "5.0 Star Google Rating",
    "Advanced Dental Technology",
    "Pain-Free Treatments",
    "Friendly & Experienced Staff",
    "Clean & Sterile Environment"
  ];

  return (
    <section className="py-24 bg-slate-50 overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl border-4 border-white aspect-[3/4] lg:aspect-[4/5] h-[600px] mx-auto lg:ml-0">
              {/* This is the better placement for your portrait clinic image */}
              <img 
                src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAFhfrpbmmBRuQhaxdpqkh_RyZ3oohFtW-v_ZKVPl-saZh3iJhpeHy3md4swH5Tef1nfREq1CMLO3AD7XJvFxTI2eWzOluyH9qRS2xIZs8S25wRyc_VsLFaCu_rndRU2m7M-uC80=s1360-w1360-h1020-rw" 
                alt="Shifa Dental Clinic Reception Area" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Design accents */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-teal-200 rounded-full blur-3xl opacity-40 -z-10" />
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-emerald-100 rounded-full blur-2xl opacity-50 -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-teal-100 text-teal-700 text-xs font-bold uppercase tracking-widest">
              Your Oral Health, Our Priority
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 leading-tight">
              A Trusted Name in Alappuzha for Over <span className="text-teal-600">Advanced Dentistry</span>
            </h2>
            <div className="space-y-6 text-slate-600 mb-10 leading-relaxed">
              <p>
                Shifa Multispeciality Dental Clinic is one of the most trusted dental clinics in Alappuzha, known for providing high-quality, painless, and patient-centered dental care.
              </p>
              <p>
                Our team of experienced doctors and friendly staff ensure every patient feels comfortable and confident throughout their treatment journey. We use modern equipment, advanced techniques, and strict sterilization protocols to deliver safe and effective results.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-4 w-4 text-teal-600" />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                  <div className="text-3xl font-bold text-teal-600">5.0</div>
                  <div>
                    <div className="flex text-amber-500">
                      {[1,2,3,4,5].map(i => <CheckCircle2 key={i} className="h-3 w-3 fill-amber-500" />)}
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Google Rating</div>
                  </div>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                  <div className="text-3xl font-bold text-teal-600">200+</div>
                  <div>
                    <div className="text-sm font-bold text-slate-700">Satisfied</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Verified Reviews</div>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
