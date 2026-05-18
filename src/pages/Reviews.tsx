import { TESTIMONIALS } from '@/constants';
import { Star, Quote, ShieldCheck, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function Reviews() {
  return (
    <div className="pt-24 pb-20">
      <section className="bg-brand-navy py-20 text-white">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold">Customer Reviews</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            We've helped thousands of El Paso residents with their plumbing needs. 
            Here's what they have to say about our commitment to quality.
          </p>
          <div className="flex justify-center items-center gap-4 pt-6">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-2xl font-bold">4.9/5</span>
            <span className="text-lg opacity-70">Based on 500+ Google Reviews</span>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Trust Indicators */}
          <div className="space-y-12 lg:sticky lg:top-32">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-brand-navy">Why We're Highly Rated</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Innovative Plumbing isn't just about fixing pipes; it's about delivering peace of mind. 
                Every review represents a homeowner we've helped secure their property.
              </p>
            </div>
            
            <div className="grid gap-6">
              {[
                { icon: ShieldCheck, title: 'Licensed Experts', desc: 'Every technician is fully licensed, insured, and background checked.' },
                { icon: ThumbsUp, title: 'Clean Service', desc: 'We respect your home. We use floor protectors and clean up thoroughly.' },
                { icon: Star, title: 'Google Verified', desc: 'Authentic reviews from verified El Paso property owners.' }
              ].map((item, i) => (
                <div key={i} className="bg-brand-gray-light p-8 rounded-3xl flex gap-6">
                  <div className="shrink-0 w-12 h-12 bg-white text-brand-orange rounded-2xl flex items-center justify-center shadow-sm">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-brand-orange text-white p-8 rounded-[2rem] space-y-6">
              <h3 className="text-2xl font-bold">Had a great experience?</h3>
              <p className="opacity-90">Help your neighbors by leaving us a review on Google or Yelp.</p>
              <div className="flex gap-4">
                <Button variant="secondary" className="bg-white text-brand-orange hover:bg-brand-navy hover:text-white rounded-xl font-bold px-8 py-6">Leave a Review</Button>
              </div>
            </div>
          </div>

          {/* Testimonials List */}
          <div className="space-y-8">
            {TESTIMONIALS.concat(TESTIMONIALS).map((t, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6 relative overflow-hidden group hover:shadow-xl transition-all">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Quote className="w-20 h-20 text-brand-navy" />
                </div>
                
                <div className="flex justify-between items-start">
                  <div className="flex gap-1 mb-2">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <div className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold tracking-widest rounded-full">
                    {t.source} review
                  </div>
                </div>

                <p className="text-xl font-medium text-brand-navy leading-relaxed italic">
                  "{t.text}"
                </p>
                
                <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                  <div className="w-12 h-12 bg-brand-orange/10 rounded-full flex items-center justify-center text-brand-orange font-bold text-xl">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-lg text-brand-navy">{t.name}</div>
                    <div className="text-sm text-slate-500">{t.date} — Verified Customer</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="bg-brand-gray-light rounded-[3rem] p-12 md:p-20 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-navy">Experience Our 5-Star Service</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Don't take our word for it—find out why we're El Paso's preferred plumbing company.
          </p>
          <Button size="lg" className="bg-brand-orange hover:bg-brand-orange/90 text-white rounded-2xl px-12 py-8 text-xl font-bold shadow-xl shadow-brand-orange/20" asChild>
            <Link to="/contact">Book Your Service Today</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
