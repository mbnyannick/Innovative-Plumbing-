import { Link } from 'react-router-dom';
import { SERVICES, CONTACT_INFO } from '@/constants';
import { buttonVariants } from '@/components/ui/button';
import { SafeImage } from '@/components/SafeImage';
import { ArrowRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { ServiceIcon } from '@/components/ServiceIcon';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function ServicesOverview() {
  const [search, setSearch] = useState('');

  const filteredServices = SERVICES.filter(s => 
    s.title.toLowerCase().includes(search.toLowerCase()) || 
    s.shortDescription.toLowerCase().includes(search.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } }
  };

  return (
    <div className="pt-24 pb-0 flex flex-col">
      <section className="bg-geometric py-24 text-white relative">
        <div className="section-container relative z-10">
          <div className="inline-block px-4 py-1 bg-brand-orange text-brand-navy text-[10px] font-black tracking-[0.3em] mb-6">
            Our Expertise
          </div>
          <h1 className="mb-8 leading-none tracking-tighter">
            Industrial Grade <br/>Solutions.
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed font-medium">
            Innovative Plumbing is El Paso's primary source for comprehensive residential and commercial liquid asset management.
          </p>
          
          <div className="max-w-xl mt-12 relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-orange w-5 h-5 z-20 group-focus-within:scale-110 transition-transform" />
            <Input 
              type="text" 
              placeholder="Search services..."
              className="pl-16 py-8 bg-white/5 text-white border-2 border-white/10 rounded-none text-[11px] font-black tracking-widest focus:bg-white focus:text-brand-navy transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="section-container py-16 md:py-24">
        <motion.div 
          className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
          key={search} // Remount on search to trigger animation
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                layout
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, scale: 0.95 }}
                className="break-inside-avoid"
              >
                <Link 
                  to={`/services/${service.id}`} 
                  className="group block bg-white border border-gray-200 lg:hover:bg-brand-navy lg:hover:-translate-y-2 lg:hover:shadow-2xl transition-all duration-500 relative"
                >
                  <div className={cn(
                    "overflow-hidden relative transition-all duration-700 border-b border-gray-200",
                    index % 3 === 0 ? "aspect-[4/3]" : index % 3 === 1 ? "aspect-square" : "aspect-[16/10]"
                  )}>
                    <SafeImage 
                      src={service.imageUrl} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 saturate-[0.8] lg:group-hover:saturate-100 transition-all duration-1000"
                      containerClassName="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-brand-navy/20 lg:group-hover:bg-transparent transition-colors duration-500" />
                    <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-10 h-10 sm:w-12 sm:h-12 bg-white flex items-center justify-center text-brand-navy shadow-2xl border-l-[6px] border-brand-orange z-20">
                      <ServiceIcon name={service.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 md:p-10 flex flex-col">
                    <h3 className="text-base sm:text-lg font-black tracking-tight mb-3 text-brand-navy lg:group-hover:text-brand-orange transition-colors duration-300 leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-gray-500 tracking-tight leading-relaxed mb-6 sm:mb-8 lg:group-hover:text-white/60 transition-colors duration-300">
                      {service.shortDescription}
                    </p>
                    <div className="flex items-center text-[10px] font-black tracking-widest text-brand-orange gap-3 mt-auto">
                      Deployment Details <ArrowRight className="w-4 h-4 lg:group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredServices.length === 0 && (
          <div className="text-center py-32 bg-brand-gray-light border border-gray-200">
            <h3 className="text-xs font-black tracking-[0.3em] text-gray-400 mb-8">No results found for "{search}"</h3>
            <button className={cn(buttonVariants({ variant: 'outline' }), "rounded-none border-2 border-brand-navy font-black text-[10px] tracking-widest px-8 py-4")} onClick={() => setSearch('')}>Reset Manifest</button>
          </div>
        )}
      </section>

      <section className="bg-brand-orange py-20">
        <div className="section-container">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="text-white space-y-4">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">Diagnostic Required?</h2>
              <p className="text-[11px] font-black tracking-[0.2em] text-brand-navy/60">
                Strategic support available for all complex plumbing infrastructures.
              </p>
            </div>
            <div className="flex gap-4">
              <Link to="/contact" className={cn(buttonVariants(), "bg-brand-navy text-white hover:bg-brand-navy/90 rounded-none px-12 py-8 font-black text-xs tracking-widest shadow-2xl h-auto flex items-center")}>
                Request Estimate
              </Link>
              <a href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`} className={cn(buttonVariants({ variant: 'outline' }), "bg-white border-white text-brand-navy hover:bg-gray-100 rounded-none px-12 py-8 font-black text-xs tracking-widest h-auto flex items-center")}>
                Direct Line
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
