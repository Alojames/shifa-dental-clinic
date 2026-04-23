import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/919745225564"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white p-4 rounded-full shadow-[0_10px_20px_rgba(34,197,94,0.3)] hover:bg-green-600 transition-all hover:-translate-y-1 active:scale-95 group relative"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[10px] font-bold py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>

      {/* Call Button - Mobile Only (visible on all for demo but functionality is call) */}
      <a 
        href="tel:09745225564"
        className="bg-teal-600 text-white p-4 rounded-full shadow-[0_10px_20px_rgba(13,148,136,0.3)] hover:bg-teal-700 transition-all hover:-translate-y-1 active:scale-95 group relative"
      >
        <Phone className="h-7 w-7" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[10px] font-bold py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Click to Call
        </span>
      </a>
    </div>
  );
}
