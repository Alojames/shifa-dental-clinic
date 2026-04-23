import { 
  Sparkles, 
  ShieldCheck, 
  Stethoscope, 
  Microscope, 
  Smile, 
  Baby, 
  UserCheck,
  CheckCircle2,
  Star
} from 'lucide-react';

export const SERVICES = [
  {
    id: 'smile-designing',
    title: 'Smile Designing',
    description: 'Enhance your smile with advanced cosmetic dental treatments designed just for you.',
    icon: Sparkles,
    path: '/services/smile-designing',
    longContent: 'Transform your smile with the best smile designing clinic in Alappuzha. We offer customized treatments including veneers, teeth whitening, and smile correction. Get a confident, natural-looking smile with our expert cosmetic dental care.'
  },
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    description: 'Pain-free root canal procedures to save your natural teeth and relieve discomfort.',
    icon: Stethoscope,
    path: '/services/root-canal',
    longContent: 'Looking for pain-free root canal treatment in Alappuzha? At Shifa Dental Clinic, we provide advanced root canal procedures that save your natural tooth and eliminate pain completely. Our expert dentists use modern techniques to ensure minimal discomfort, quick recovery, and long-lasting results.'
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    description: 'Permanent solutions for missing teeth with long-lasting and natural results.',
    icon: Microscope,
    path: '/services/dental-implants',
    longContent: 'Replace missing teeth with permanent dental implants in Alappuzha. Our implants provide a natural look and feel, long-lasting durability, and improved chewing and speech. Consult Shifa Dental Clinic for reliable and affordable dental implant solutions.'
  },
  {
    id: 'orthodontics',
    title: 'Orthodontic Treatment',
    description: 'Straighten your teeth with braces and aligners for a confident smile.',
    icon: Smile,
    path: '/services/orthodontics'
  },
  {
    id: 'veneers',
    title: 'Veneers Treatment',
    description: 'Get a flawless smile with custom-designed veneers for natural-looking results.',
    icon: CheckCircle2,
    path: '/services/veneers'
  },
  {
    id: 'pediatric',
    title: 'Pediatric Dentistry',
    description: 'Gentle and caring dental treatments specially designed for children.',
    icon: Baby,
    path: '/services/pediatric'
  },
  {
    id: 'teeth-whitening',
    title: 'Cleaning & Whitening',
    description: 'Achieve a brighter and healthier smile with professional cleaning and whitening.',
    icon: Stethoscope,
    path: '/services/teeth-whitening'
  },
  {
    id: 'general-dentistry',
    title: 'General Dentistry',
    description: 'Complete dental care for you and your family in a comfortable environment.',
    icon: UserCheck,
    path: '/services/general'
  }
];

export const TESTIMONIALS = [
  {
    name: "Rahul S.",
    text: "Friendly and experienced staff, good atmosphere and excellent service.",
    rating: 5
  },
  {
    name: "Anjali M.",
    text: "A reliable place for quality dental treatment.",
    rating: 5
  },
  {
    name: "Suresh P.",
    text: "Doctor and staff are well trained and very customer friendly.",
    rating: 5
  },
  {
    name: "Lekshmi V.",
    text: "I had a comfortable and painless experience. Highly recommended!",
    rating: 5
  }
];

export const BLOGS = [
  {
    title: "Top 5 Signs You Need a Root Canal Treatment",
    points: [
      "Severe tooth pain",
      "Sensitivity to hot/cold",
      "Swollen gums",
      "Tooth discoloration",
      "Pain while chewing"
    ],
    cta: "If you notice these symptoms, visit the best dental clinic in Alappuzha immediately."
  },
  {
    title: "How to Choose the Best Dentist in Alappuzha",
    points: [
      "Check Google reviews",
      "Look for experienced doctors",
      "Modern equipment",
      "Clean and hygienic clinic"
    ],
    cta: "Shifa Dental Clinic meets all these standards, making it a trusted choice."
  }
];

export const STATS = [
  { label: "Happy Patients", value: "5000+", icon: Smile },
  { label: "Google Rating", value: "5.0 ★", icon: Star },
  { label: "Success Rate", value: "99%", icon: ShieldCheck },
  { label: "Experienced Doctors", value: "10+", icon: UserCheck }
];
