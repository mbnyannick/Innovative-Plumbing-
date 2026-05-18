import * as React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Send,
  Loader2,
  ArrowRight
} from 'lucide-react';
import { SERVICES, CONTACT_INFO } from '@/constants';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    preferredTime: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const leadsRef = collection(db, 'leads');
      await addDoc(leadsRef, {
        ...formData,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        serviceType: '',
        preferredTime: '',
        message: ''
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'leads');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-0">
      {/* Hero Header */}
      <section className="bg-geometric py-20 md:py-32 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-orange/10 -skew-x-12 translate-x-1/2" />
        <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="max-w-2xl space-y-8">
            <div className="inline-block px-4 py-1 bg-brand-orange text-brand-navy text-[10px] font-black tracking-[0.3em]">
              Contact Dispatch
            </div>
            <h1 className="text-5xl md:text-8xl font-black leading-none tracking-tighter">Initiate <br/>Deployment.</h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium">
              Innovative Plumbing provides rapid strategic support for all residental and commercial infrastructure requests across the greater El Paso area.
            </p>
          </div>
        </div>
      </section>

      <section className="section-container py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 md:gap-24">
          {/* Contact Information Cards */}
          <div className="space-y-12">
            <div className="bg-brand-orange text-white p-10 md:p-12 shadow-2xl relative overflow-hidden group border-l-[12px] border-white">
              <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12 group-hover:rotate-0 transition-transform">
                <Phone className="w-24 h-24" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tighter leading-none">Emergency?</h3>
              <p className="text-[10px] font-black tracking-widest text-brand-navy/60 mb-8">Call our rapid response line immediately.</p>
              <a href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`} className="text-2xl md:text-3xl font-black flex items-center gap-4 tracking-tighter">
                <Phone className="w-7 h-7 md:w-8 md:h-8" />
                {CONTACT_INFO.phone}
              </a>
            </div>

            <div className="space-y-8">
              <h3 className="text-[10px] font-black tracking-[0.3em] text-brand-navy opacity-40">System Logistics</h3>
              
              <div className="space-y-8 md:space-y-10">
                {[
                  { icon: Mail, label: 'Transmission', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
                  { icon: MapPin, label: 'Coordinates', value: CONTACT_INFO.address, href: '#' },
                  { icon: Clock, label: 'Uptime', value: `M-F: ${CONTACT_INFO.hours.weekday}`, href: '#' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 items-start group">
                    <div className="w-12 h-12 border-2 border-brand-navy flex items-center justify-center text-brand-orange shrink-0 group-hover:bg-brand-navy transition-colors">
                      <item.icon className="w-5 h-5 transition-colors group-hover:text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[9px] font-black tracking-widest text-slate-400 mb-1">{item.label}</div>
                      <a href={item.href} className="text-[11px] font-black tracking-tight text-brand-navy hover:text-brand-orange transition-colors truncate block">
                        {item.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Maps Placeholder/Embed */}
            <div className="border-[10px] border-brand-gray-light grayscale hover:grayscale-0 transition-all duration-700 h-64 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108502.1345474668!2d-106.51478149175402!3d31.80587786016629!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86e73f8bc5fe3b20%3A0xe3950f295e0c703f!2sEl%20Paso%2C%20TX!5e0!3m2!1sen!2sus!4v1715975510000!5m2!1sen!2sus" 
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {isSubmitted ? (
              <div className="bg-brand-gray-light p-10 md:p-24 text-center space-y-10 animate-in zoom-in duration-300 border-t-[15px] border-brand-orange h-full flex flex-col justify-center">
                <div className="w-24 h-24 bg-brand-navy text-white flex items-center justify-center mx-auto shadow-2xl">
                  <CheckCircle2 className="w-12 h-12 text-brand-orange" />
                </div>
                <div className="space-y-4">
                  <h2 className="tracking-tighter mb-4">Manifest Received.</h2>
                  <p className="text-[10px] font-black tracking-widest text-slate-500 max-w-sm mx-auto leading-relaxed">
                    Logistics team alerted. We will authorize support shortly to discuss your infrastructure requirements.
                  </p>
                </div>
                <div className="pt-6">
                  <Button 
                    onClick={() => setIsSubmitted(false)}
                    className="bg-brand-orange text-white font-black text-xs tracking-widest rounded-none px-12 py-8 hover:bg-[#ea6a15] w-full sm:w-auto"
                  >
                    New Transmission
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white p-8 sm:p-12 md:p-16 border-t-[10px] md:border-t-[20px] border-brand-navy space-y-12 shadow-2xl">
                <div className="space-y-4 text-center sm:text-left">
                  <h2 className="tracking-tighter">Request Estimate</h2>
                  <p className="text-[9px] sm:text-[10px] font-black tracking-widest text-slate-400">Provide infrastructure requirements below.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <Label htmlFor="name" className="text-[10px] font-black tracking-widest text-brand-navy">Full Name</Label>
                    <Input 
                      id="name" 
                      placeholder="Identify sender..." 
                      className="py-8 px-6 rounded-none border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-brand-orange transition-all text-[11px] font-black tracking-widest" 
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-4">
                    <Label htmlFor="phone" className="text-[10px] font-black tracking-widest text-brand-navy">Contact Frequency</Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="(915) 555-0123" 
                      className="py-8 px-6 rounded-none border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-brand-orange transition-all text-[11px] font-black tracking-widest" 
                      required
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <Label htmlFor="email" className="text-[10px] font-black tracking-widest text-brand-navy">Digital Channel</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="Email address..." 
                      className="py-8 px-6 rounded-none border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-brand-orange transition-all text-[11px] font-black tracking-widest" 
                      required
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-4">
                    <Label htmlFor="service" className="text-[10px] font-black tracking-widest text-brand-navy">Sector Requirement</Label>
                    <div className="relative">
                      <select 
                        id="service"
                        className="w-full py-5 px-6 rounded-none border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-brand-orange transition-all text-[11px] font-black tracking-widest outline-none appearance-none cursor-pointer"
                        required
                        value={formData.serviceType}
                        onChange={e => setFormData({...formData, serviceType: e.target.value})}
                      >
                        <option value="">Select sector...</option>
                        {SERVICES.map(s => (
                          <option key={s.id} value={s.title}>{s.title}</option>
                        ))}
                        <option value="other">Other Plumbing Service</option>
                      </select>
                      <ArrowRight className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 w-4 h-4 pointer-events-none text-brand-orange" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label htmlFor="message" className="text-[10px] font-black tracking-widest text-brand-navy">Technical Brief / Requirements</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Describe infrastructure status..." 
                    className="min-h-[200px] p-8 rounded-none border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-brand-orange transition-all text-[11px] font-bold tracking-widest leading-relaxed"
                    required
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-brand-navy hover:bg-brand-navy/90 text-white py-12 text-[11px] font-black tracking-[0.3em] rounded-none shadow-2xl disabled:opacity-70 transition-all flex items-center justify-center gap-4 group"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Transmitting...
                    </>
                  ) : (
                    <>
                      Authorize Deployment
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
