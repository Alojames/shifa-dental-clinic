import { motion } from 'motion/react';
import { Star, Zap, Users, ShieldCheck } from 'lucide-react';

const reasons = [
  {
    icon: Star,
    title: "5.0⭐ Rating",
    desc: "Trusted by 200+ happy patients in Alappuzha for consistent quality care.",
    color: "bg-amber-50 text-amber-600"
  },
  {
    icon: Zap,
    title: "Painless Treatment",
    desc: "Advanced techniques ensuring a comfortable and pain-free dental experience.",
    color: "bg-teal-50 text-teal-600"
  },
  {
    icon: Users,
    title: "Experienced Staff",
    desc: "Friendly dental professionals dedicated to your oral health and comfort.",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: ShieldCheck,
    title: "Sterile Environment",
    desc: "Highest standards of hygiene and sterilization for patient safety.",
    color: "bg-purple-50 text-purple-600"
  }
];

export default function TrustSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Patients Trust Shifa Dental Clinic</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">We combine expertise with cutting-edge technology to provide the best dental care experience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:shadow-premium transition-all group"
            >
              <div className={`h-14 w-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
