import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star, Shield, Clock, Phone } from 'lucide-react';
import { SERVICES, TESTIMONIALS, CONTACT_INFO } from '@/constants';
import { ServiceIcon } from '@/components/ServiceIcon';
import { SafeImage } from '@/components/SafeImage';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col lg:flex-row pt-28 border-b border-gray-200">
        <div className="lg:w-1/2 p-6 sm:p-12 md:p-16 lg:p-24 flex flex-col justify-center bg-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex text-brand-orange text-lg">★★★★★</div>
            <span className="text-[10px] font-black tracking-[0.25em] text-gray-400">500+ Google Reviews</span>
          </div>
          <h1 className="leading-[1] mb-8 text-brand-navy font-bold">
            Trusted Plumbing <br className="hidden sm:block" />Experts in <span className="text-brand-orange leading-tight inline-block">El Paso.</span>
          </h1>
          <p className="text-gray-600 mb-10 max-w-lg leading-relaxed font-medium">
            From emergency leaks to tankless water installations, we provide industrial-grade reliability for El Paso homes and businesses. 
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-brand-orange hover:bg-[#ea6a15] text-white px-8 md:px-10 py-6 md:py-8 font-black text-[10px] md:text-xs tracking-widest rounded-none shadow-xl shadow-brand-orange/20" asChild>
              <Link to="/contact">Request Free Estimate</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-brand-navy text-brand-navy px-8 md:px-10 py-6 md:py-8 font-black text-[10px] md:text-xs tracking-widest rounded-none hover:bg-brand-navy hover:text-white transition-all shadow-lg" asChild>
              <Link to="/services">View Services</Link>
            </Button>
          </div>
        </div>

        {/* Hero Visual Area */}
        <div className="lg:w-1/2 bg-brand-navy relative overflow-hidden min-h-[400px] lg:min-h-0">
          {/* Abstract geometric patterns */}
          <div className="absolute inset-0 opacity-15">
            <div className="absolute top-10 left-10 w-48 h-48 md:w-64 md:h-64 border-[20px] md:border-[30px] border-white rounded-full"></div>
            <div className="absolute top-[30%] right-10 w-64 h-64 md:w-96 md:h-96 border-[30px] md:border-[40px] border-brand-orange rounded-full"></div>
            <div className="absolute bottom-20 left-10 md:left-20 w-1/2 h-1.5 bg-white"></div>
            <div className="absolute bottom-28 left-10 md:left-20 w-1/2 h-1.5 bg-white"></div>
          </div>
          
          <SafeImage 
            src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop" 
            alt="Plumbing Visual"
            className="w-full h-full object-cover mix-blend-overlay opacity-40 grayscale"
            containerClassName="absolute inset-0 w-full h-full bg-brand-navy"
          />

          {/* Floating Trust Card */}
          <div className="absolute bottom-8 right-6 md:bottom-12 md:right-12 bg-white p-6 md:p-10 shadow-2xl max-w-[280px] md:max-w-xs border-l-[8px] md:border-l-[12px] border-brand-orange animate-in fade-in zoom-in duration-700">
            <div className="text-3xl md:text-5xl font-black text-brand-navy mb-1 tracking-tighter leading-none">60 MIN</div>
            <div className="text-[10px] font-black text-brand-orange tracking-widest mb-3 md:mb-4">Emergency Response</div>
            <p className="text-[10px] md:text-[11px] text-gray-500 font-bold leading-relaxed tracking-tight">
              Available 24/7 for all plumbing emergencies across the greater El Paso area.
            </p>
          </div>
        </div>
      </section>

      {/* Service Grid - Geometric Logic */}
      <section className="bg-brand-gray-light">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-gray-200">
          {SERVICES.slice(0, 4).map((service) => (
            <Link 
              key={service.id} 
              to={`/services/${service.id}`} 
              className="p-8 sm:p-10 md:p-12 lg:p-16 border-r border-b border-gray-200 hover:bg-white transition-all group flex flex-col"
            >
              <div className="w-12 h-12 mb-8 border-2 border-brand-navy group-hover:bg-brand-navy flex items-center justify-center transition-colors">
                <ServiceIcon name={service.icon} className="w-6 h-6 text-brand-orange" />
              </div>
              <h3 className="font-black text-[11px] tracking-[0.2em] mb-4 text-brand-navy group-hover:text-brand-orange transition-colors">
                {service.title}
              </h3>
              <p className="text-[10px] text-gray-500 font-bold leading-relaxed tracking-wider mb-8 flex-grow">
                {service.shortDescription}
              </p>
              <div className="text-[10px] font-black text-brand-orange tracking-widest opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all flex items-center gap-2">
                Deployment Details <ArrowRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Section - Sharp Corners */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 md:gap-20 lg:gap-24 items-center">
            <div className="space-y-8 md:space-y-12">
              <div className="inline-block px-4 py-1 bg-brand-navy text-white text-[10px] font-black tracking-[0.3em]">
                Why Choose Us
              </div>
              <h2 className="leading-none text-brand-navy tracking-tighter">
                Industrial Strength <br className="hidden sm:block" />
                <span className="text-brand-orange">Reliability.</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed max-w-xl">
                We combine traditional Texas values with modern sonar leak detection to deliver the most reliable results in the region.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
                {[
                  { title: 'Licensed Pros', desc: 'Fully licensed & insured for residential and commercial works.' },
                  { title: 'Fixed Pricing', desc: 'Upfront quotes with zero hidden fees. Guaranteed satisfaction.' },
                  { title: 'Rapid Response', desc: 'Strategically stationed teams for 60-minute emergency arrival.' },
                  { title: 'Local Pride', desc: 'Family-owned and serving El Paso with integrity since 2008.' }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col gap-3">
                    <div className="w-8 h-1 bg-brand-orange"></div>
                    <h5 className="font-black text-[11px] tracking-widest text-brand-navy">{item.title}</h5>
                    <p className="text-[10px] font-bold text-gray-500 tracking-tight leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative mt-8 lg:mt-0">
              <div className="aspect-square bg-brand-navy p-1">
                <SafeImage 
                  src="https://images.unsplash.com/photo-1542013936693-884638332954?q=80&w=1000&auto=format&fit=crop" 
                  alt="Plumbing Precision" 
                  className="w-full h-full object-cover filter contrast-125 grayscale hover:grayscale-0 transition-all duration-700"
                  containerClassName="w-full h-full"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 bg-brand-orange p-6 md:p-10 shadow-2xl hidden sm:block border-t-[8px] border-l-[8px] border-white">
                <div className="text-4xl md:text-6xl font-black text-white mb-2 tracking-tighter leading-none">15+</div>
                <div className="text-[10px] font-black text-brand-navy tracking-widest">Years of Service</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Geometric Polish */}
      <section className="bg-brand-gray-light py-16 md:py-24 border-b border-gray-200">
        <div className="section-container">
          <div className="text-center mb-16 md:mb-20 space-y-4">
            <span className="text-[10px] font-black text-brand-orange tracking-[0.4em]">Testimonials</span>
            <h3 className="text-4xl md:text-5xl lg:text-7xl font-black text-brand-navy tracking-tighter">Reputation Built <br className="hidden sm:block" />In El Paso.</h3>
          </div>
          
          <div className="grid md:grid-cols-3 border-t border-l border-gray-200 bg-white">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="p-8 md:p-12 border-r border-b border-gray-200 flex flex-col justify-between hover:bg-brand-navy group transition-colors">
                <div className="space-y-6">
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <div key={i} className="w-3 h-3 bg-brand-orange"></div>
                    ))}
                  </div>
                  <p className="text-[11px] font-black leading-relaxed text-gray-500 group-hover:text-white transition-colors tracking-tight">
                    "{t.text}"
                  </p>
                </div>
                <div className="pt-10 flex items-center justify-between">
                  <div className="text-[10px] font-black tracking-widest text-brand-navy group-hover:text-brand-orange transition-colors">{t.name}</div>
                  <div className="text-[10px] font-bold text-gray-400 group-hover:text-white/40 transition-colors">{t.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Styled Section */}
      <section className="bg-brand-orange py-12 md:py-20 lg:py-32">
        <div className="section-container flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-20">
          <div className="space-y-6 text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-white tracking-tighter leading-none">Ready to Start?</h2>
            <div className="flex justify-center lg:justify-start gap-8">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-white"></div>
                <span className="text-white font-black text-[10px] tracking-widest">Residential</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-white"></div>
                <span className="text-white font-black text-[10px] tracking-widest">Commercial</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center lg:items-end gap-6 text-center lg:text-right w-full lg:w-auto">
            <span className="text-white text-[10px] font-black tracking-widest">Need immediate help?</span>
            <div className="bg-brand-navy text-white px-8 md:px-12 py-6 md:py-8 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter shadow-2xl border-l-[8px] md:border-l-[12px] border-white w-full sm:w-auto">
              ({CONTACT_INFO.phone})
            </div>
            <Button size="lg" className="bg-white text-brand-navy hover:bg-gray-100 rounded-none px-12 py-8 font-black tracking-widest text-xs w-full sm:w-auto" asChild>
              <Link to="/contact">Request Estimate</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
