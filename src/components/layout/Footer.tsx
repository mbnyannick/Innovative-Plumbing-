import { Link } from 'react-router-dom';
import { CONTACT_INFO, SERVICES } from '@/constants';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white pt-24 pb-12 border-t-[10px] border-brand-orange">
      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Col */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-brand-orange flex items-center justify-center text-brand-navy font-black text-xl">
                IP
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black leading-none tracking-tighter uppercase text-white">
                  Innovative<span className="text-brand-orange">Plumbing</span>
                </span>
              </div>
            </Link>
            <p className="text-[11px] font-bold tracking-widest leading-relaxed text-slate-400">
              Premium plumbing services in El Paso, TX. Family owned, locally operated, and committed to industrial strength reliability since 2008.
            </p>
            <div className="flex items-center gap-4 pt-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="border-l border-white/10 pl-8">
            <h4 className="text-xs font-black tracking-[0.3em] mb-8 text-brand-orange">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Reviews', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-[10px] font-black tracking-widest text-slate-400 hover:text-brand-orange transition-all flex items-center gap-2"
                  >
                    <div className="w-1 h-1 bg-brand-orange"></div> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="border-l border-white/10 pl-8">
            <h4 className="text-xs font-black tracking-[0.3em] mb-8 text-brand-orange">Experts</h4>
            <ul className="space-y-4">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link 
                    to={`/services/${service.id}`}
                    className="text-[10px] font-black tracking-widest text-slate-400 hover:text-brand-orange transition-all flex items-center gap-2"
                  >
                    <div className="w-1 h-1 bg-brand-orange"></div> {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="border-l border-white/10 pl-8">
            <h4 className="text-xs font-black tracking-[0.3em] mb-8 text-brand-orange">Dispatch</h4>
            <ul className="space-y-8">
              <li className="flex gap-4">
                <div className="w-8 h-8 border border-white/20 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-brand-orange" />
                </div>
                <div>
                  <div className="text-[10px] font-black tracking-widest text-slate-400 mb-1">Emergency Call</div>
                  <a href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`} className="text-sm font-black tracking-widest hover:text-brand-orange transition-colors">
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 border border-white/20 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-brand-orange" />
                </div>
                <div>
                  <div className="text-[10px] font-black tracking-widest text-slate-400 mb-1">Email Inquiry</div>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="text-[10px] font-black tracking-widest hover:text-brand-orange transition-colors truncate block max-w-[150px]">
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-500 text-[10px] font-black tracking-[0.2em]">
            © {currentYear} Innovative Plumbing El Paso. Licensed M-79936 & Insured.
          </p>
          <div className="flex gap-8 text-[10px] font-black tracking-widest text-slate-500">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
