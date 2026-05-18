import { Phone, Calendar } from 'lucide-react';
import { CONTACT_INFO } from '@/constants';
import { Link } from 'react-router-dom';

export default function MobileCTA() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full z-40 p-4 pb-6 bg-gradient-to-t from-white via-white to-transparent pointer-events-none">
      <div className="flex gap-3 pointer-events-auto">
        <a 
          href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`} 
          className="flex-1 bg-brand-navy text-white flex items-center justify-center gap-2 py-4 rounded-xl font-bold shadow-xl active:scale-95 transition-transform"
        >
          <Phone className="w-5 h-5 text-brand-orange" />
          Call Now
        </a>
        <Link 
          to="/contact" 
          className="flex-1 bg-brand-orange text-white flex items-center justify-center gap-2 py-4 rounded-xl font-bold shadow-xl active:scale-95 transition-transform"
        >
          <Calendar className="w-5 h-5" />
          Estimate
        </Link>
      </div>
    </div>
  );
}
