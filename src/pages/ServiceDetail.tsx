import { useParams, Link, useNavigate } from 'react-router-dom';
import { SERVICES, CONTACT_INFO } from '@/constants';
import { Button } from '@/components/ui/button';
import { SafeImage } from '@/components/SafeImage';
import { 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight,
  Phone, 
  Clock, 
  ShieldCheck, 
  ChevronRight,
  HelpCircle
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const service = SERVICES.find(s => s.id === serviceId);

  if (!service) {
    return (
      <div className="pt-40 pb-20 text-center container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
        <Button onClick={() => navigate('/services')}>Back to All Services</Button>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-0">
      {/* Breadcrumbs */}
      <nav className="container mx-auto px-6 md:px-12 lg:px-24 pt-12 pb-4">
        <div className="flex items-center gap-2 text-xs font-black tracking-widest text-slate-400">
          <Link to="/" className="hover:text-brand-orange">Dispatch</Link>
          <div className="w-1 h-1 bg-brand-orange"></div>
          <Link to="/services" className="hover:text-brand-orange">Manifest</Link>
          <div className="w-1 h-1 bg-brand-orange"></div>
          <span className="text-brand-navy">{service.title}</span>
        </div>
      </nav>

      {/* Hero Header */}
      <section className="section-container py-8 md:py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="space-y-8 md:space-y-10">
            <h1 className="leading-[1.1] text-brand-navy tracking-tighter">
              {service.title} <br />
              <span className="text-brand-orange leading-none">Operations.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium max-w-xl">
              {service.fullDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-brand-orange hover:bg-brand-orange/90 text-white rounded-none px-10 md:px-12 py-6 md:py-8 font-black text-[10px] md:text-xs tracking-widest shadow-2xl" asChild>
                <Link to="/contact">Request Deployment</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white rounded-none px-10 md:px-12 py-6 md:py-8 font-black text-[10px] md:text-xs tracking-widest" asChild>
                <a href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`}>Emergency Call</a>
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 pt-8 md:pt-10 border-t border-slate-100">
              {[
                { label: 'Availability', value: '24/7 Priority', icon: Clock },
                { label: 'Certification', value: 'Master Plumber', icon: ShieldCheck },
                { label: 'Assurance', value: 'Full Warranty', icon: CheckCircle2 },
              ].map((pill, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <pill.icon className="w-5 h-5 text-brand-orange" />
                  <div className="text-[11px] font-black tracking-wide text-slate-400">{pill.label}</div>
                  <div className="text-xs font-black text-brand-navy">{pill.value}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative mt-8 lg:mt-0">
            <div className="aspect-[4/3] bg-brand-navy p-1">
              <SafeImage 
                src={service.imageUrl} 
                alt={service.title}
                className="w-full h-full object-cover grayscale brightness-90 lg:hover:grayscale-0 transition-all duration-700"
                containerClassName="w-full h-full"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 bg-brand-orange p-6 md:p-8 shadow-2xl border-l-[8px] border-white">
              <div className="text-[10px] font-black text-white tracking-widest leading-none mb-2">Service ID</div>
              <div className="text-xl md:text-3xl font-black text-brand-navy tracking-tighter whitespace-nowrap">{service.id.replace(/-/g, '')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-container py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-20 md:space-y-24">
            <div className="space-y-8 md:space-y-12">
              <h2 className="tracking-tighter text-brand-navy">Capabilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex gap-6 p-8 md:p-10 bg-brand-gray-light border-l-8 border-brand-orange transition-all">
                    <span className="text-2xl md:text-3xl font-black text-brand-navy/10 leading-none">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-black text-xs tracking-tight text-brand-navy mt-0.5 leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8 md:space-y-12">
              <h2 className="tracking-tighter text-brand-navy">Process</h2>
              <div className="space-y-0 border-t border-gray-200">
                {service.process.map((step, i) => (
                  <div key={i} className="flex items-center gap-6 md:gap-8 py-6 md:py-8 border-b border-gray-200 group lg:hover:bg-brand-gray-light transition-colors px-2 md:px-4">
                    <div className="text-4xl md:text-5xl font-black text-brand-orange/20 lg:group-hover:text-brand-orange transition-colors tracking-tighter leading-none">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="text-xs md:text-sm font-black tracking-widest text-brand-navy leading-relaxed">
                      {step}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8 md:space-y-12">
              <h2 className="tracking-tighter text-brand-navy">Queries</h2>
              <Accordion className="w-full space-y-4">
                {service.faqs.map((faq, i) => (
                  <AccordionItem key={i} className="border-2 border-gray-100 px-6 md:px-8 py-2">
                    <AccordionTrigger className="text-left font-black text-xs tracking-wide py-6 hover:text-brand-orange hover:no-underline">
                      0{i + 1} // {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-xs font-bold text-slate-500 leading-relaxed pb-8 tracking-tight">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-12">
            {/* Sidebar CTA Card */}
            <div className="bg-brand-navy text-white p-8 md:p-12 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/10 -mr-12 -mt-12 rotate-45"></div>
              <h3 className="text-2xl md:text-3xl font-black mb-8 tracking-tighter leading-none">Protocol</h3>
              <p className="text-xs font-bold text-slate-400 mb-10 leading-relaxed tracking-tight">
                Authorizing professional diagnostics for your unit.
              </p>
              <div className="space-y-6 mb-12">
                {[
                  'Professional Assessment',
                  'Upfront Cost Estimates',
                  '24/7 Strategic Support'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-brand-orange shrink-0"></div>
                    <span className="text-xs font-black tracking-tight leading-tight">{item}</span>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-brand-orange text-white py-8 md:py-10 text-xs font-black tracking-widest rounded-none shadow-2xl hover:bg-[#ea6a15] transition-all" asChild>
                <Link to="/contact">Request Estimate</Link>
              </Button>
            </div>

            {/* Other Services */}
            <div className="bg-brand-gray-light p-8 md:p-12 border border-gray-100">
              <h4 className="text-[10px] font-black tracking-[0.3em] mb-10 text-brand-orange">Other Manifests</h4>
              <ul className="space-y-2">
                {SERVICES.filter(s => s.id !== serviceId).slice(0, 5).map(s => (
                  <li key={s.id}>
                    <Link to={`/services/${s.id}`} className="flex items-center justify-between group py-4 border-b border-gray-200 lg:hover:border-brand-orange transition-all">
                      <span className="text-[10px] font-black tracking-widest text-brand-navy lg:group-hover:text-brand-orange leading-tight">{s.title}</span>
                      <ArrowRight className="w-4 h-4 text-slate-300 lg:group-hover:text-brand-orange lg:group-hover:translate-x-1 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Persistent CTA Banner */}
      <section className="bg-brand-orange py-16 md:py-24">
        <div className="section-container flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="leading-none text-white tracking-tighter">Emergency Protocol?</h2>
            <p className="text-[11px] font-black tracking-[0.2em] text-brand-navy/60">Deployment active 24/7 across all El Paso sectors.</p>
          </div>
          <Button size="lg" className="bg-brand-navy text-white hover:bg-brand-navy/90 rounded-none px-12 py-8 font-black text-xs tracking-widest shadow-2xl" asChild>
            <a href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`}>Direct Dispatch: {CONTACT_INFO.phone}</a>
          </Button>
        </div>
      </section>
    </div>
  );
}
