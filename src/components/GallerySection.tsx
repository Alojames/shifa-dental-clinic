import { motion } from 'motion/react';

const transformations = [
  {
    title: "Smile Designing",
    before: "https://images.unsplash.com/photo-1588776814546-1ffce47267a5?auto=format&fit=crop&q=80&w=600",
    after: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600",
    desc: "Full aesthetic restoration for a confident natural smile."
  },
  {
    title: "Veneers Treatment",
    before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
    after: "https://images.unsplash.com/photo-1575333127323-d3455988e040?auto=format&fit=crop&q=80&w=600",
    desc: "Custom porcelain veneers for perfect alignment and shade."
  },
  {
    title: "Teeth Whitening",
    before: "https://images.unsplash.com/photo-1468493298337-0475d523f4af?auto=format&fit=crop&q=80&w=600",
    after: "https://images.unsplash.com/photo-1571775191986-7243c2f085fd?auto=format&fit=crop&q=80&w=1000",
    desc: "Professional whitening treatment for a bright, healthy look."
  }
];

export default function GallerySection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Real Smile Transformations</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">See the world-class results we achieve for our patients everyday.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {transformations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative rounded-[3rem] overflow-hidden shadow-premium mb-6 bg-white p-2">
                <div className="grid grid-cols-2 gap-2 h-64">
                   <div className="relative overflow-hidden rounded-l-[2rem]">
                      <img src={item.before} alt="Before" className="w-full h-full object-cover grayscale" />
                      <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest">Before</div>
                   </div>
                   <div className="relative overflow-hidden rounded-r-[2rem]">
                      <img src={item.after} alt="After" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-2 right-2 bg-teal-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest">After</div>
                   </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
