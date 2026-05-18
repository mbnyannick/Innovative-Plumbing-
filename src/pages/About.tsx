import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Shield, Clock, Award, CheckCircle2 } from 'lucide-react';
import { SafeImage } from '@/components/SafeImage';

export default function About() {
  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="bg-brand-navy py-20 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Innovative Plumbing</h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            Serving El Paso with integrity, expertise, and a commitment to quality that speaks for itself.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="container mx-auto px-4 py-24">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy">Our Story</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Founded in 2008, Innovative Plumbing began with a simple mission: to provide El Paso homeowners with a level of professionalism and technical expertise that was often missing in the industry.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              What started as a two-man team has grown into one of the region's most trusted full-service plumbing companies. We've built our reputation on being there when others aren't—especially during midnight emergencies and complex industrial challenges.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {[
                'Family Owned & Operated',
                'Certified Master Plumbers',
                'Community Focused',
                'Quality Guarantee'
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 font-bold text-brand-navy">
                  <CheckCircle2 className="w-5 h-5 text-brand-orange" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="rounded-none overflow-hidden shadow-2xl bg-brand-navy p-1">
              <SafeImage 
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1000&auto=format&fit=crop" 
                alt="Our Team"
                className="w-full h-full object-cover"
                containerClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-gray-light py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-slate-600 max-w-xl mx-auto">The principles that guide every wrench turn and customer interaction.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Integrity First',
                desc: 'We never upsell services you don\'t need. Honest diagnostics and transparent pricing are our baseline.'
              },
              {
                icon: Clock,
                title: 'Respect for Time',
                desc: 'We arrive on time, work efficiently, and communicate clearly if plans change.'
              },
              {
                icon: Award,
                title: 'Excellence Always',
                desc: 'We don\'t just "fix" it—we ensure it\'s built to last, using the best materials and latest technology.'
              }
            ].map((value, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl text-center space-y-4 shadow-sm">
                <div className="w-16 h-16 bg-brand-orange/10 text-brand-orange rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold">{value.title}</h4>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
