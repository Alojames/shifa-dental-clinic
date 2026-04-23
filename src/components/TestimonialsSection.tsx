import { motion } from 'motion/react';
import { TESTIMONIALS } from '../constants/data';
import { Star, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-white" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-4 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest"
          >
            Testimonials
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            What Our Patients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TESTIMONIALS.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-50 p-8 rounded-[2.5rem] relative hover:bg-teal-50 transition-colors group"
            >
              <div className="absolute top-6 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="h-10 w-10 text-teal-600" />
              </div>
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-600 italic leading-relaxed mb-8 relative z-10">
                “{review.text}”
              </p>
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-teal-200 flex items-center justify-center font-bold text-teal-700 text-sm">
                  {review.name.charAt(0)}
                </div>
                <div className="font-bold text-slate-900 text-sm">{review.name}</div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 p-12 rounded-[3.5rem] bg-teal-600 text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                    <h3 className="text-3xl font-bold mb-4">Start Your Transformation</h3>
                    <p className="text-teal-50 font-medium leading-relaxed opacity-90">
                        See real results of our treatments. From smile designing to teeth whitening, we help patients achieve confident, beautiful smiles.
                    </p>
                </div>
                <div className="flex justify-center md:justify-end">
                    <button className="bg-white text-teal-600 px-10 py-5 rounded-full font-bold hover:bg-teal-50 shadow-lg shadow-black/10 transition-all text-lg">
                        View Before & After
                    </button>
                </div>
            </div>
            {/* Background design */}
            <div className="absolute top-0 right-0 h-full w-1/3 bg-white/5 skew-x-[-30deg] translate-x-20" />
        </div>
      </div>
    </section>
  );
}
