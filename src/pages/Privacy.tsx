import * as React from 'react';

export default function Privacy() {
  return (
    <div className="pt-24 pb-0">
      <section className="bg-brand-navy py-16 md:py-24 text-white relative overflow-hidden">
        <div className="section-container relative z-10">
          <div className="inline-block px-4 py-1 bg-brand-orange text-brand-navy text-[10px] font-black tracking-[0.3em] mb-6">
            Legal Protocol
          </div>
          <h1 className="text-5xl md:text-8xl font-black leading-none tracking-tighter mb-6">
            Privacy <br/>Policy.
          </h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium max-w-2xl">
            Our strategic data management commitment to the citizens of El Paso.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/4 h-full bg-brand-orange/5 -skew-x-12 translate-x-1/2"></div>
      </section>

      <section className="section-container py-16 md:py-24">
        <div className="max-w-4xl space-y-16">
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-brand-navy tracking-tighter">01 // Information Capture</h2>
            <p className="text-[11px] font-bold tracking-tight text-slate-500 leading-relaxed">
              Innovative Plumbing collects data necessary to authorize and execute plumbing deployments. This includes name, coordinate location (address), and transmission frequency (phone/email). We do not capture sensitive digital assets without explicit authorization.
            </p>
          </div>

          <div className="space-y-6 border-t border-gray-100 pt-16">
            <h2 className="text-2xl font-black text-brand-navy tracking-tighter">02 // Data Deployment</h2>
            <p className="text-[11px] font-bold tracking-tight text-slate-500 leading-relaxed">
              Your information is utilized strictly for logistics, diagnostic scheduling, and direct communication regarding infrastructure requirements. We do not sell or trade your data manifest to external sectors.
            </p>
          </div>

          <div className="space-y-6 border-t border-gray-100 pt-16">
            <h2 className="text-2xl font-black text-brand-navy tracking-tighter">03 // Security Protocol</h2>
            <p className="text-[11px] font-bold tracking-tight text-slate-500 leading-relaxed">
              We implement industrial-strength security measures to protect your personal data from unauthorized access or breach. Our digital infrastructure is monitored 24/7 to ensure the integrity of our client manifests.
            </p>
          </div>

          <div className="space-y-6 border-t border-gray-100 pt-16 pb-20">
            <h2 className="text-2xl font-black text-brand-navy tracking-tighter">04 // Contact Authorization</h2>
            <p className="text-[11px] font-bold tracking-tight text-slate-500 leading-relaxed">
              By submitting an estimate request, you authorize Innovative Plumbing to contact you via the provided channels. To revoke authorization, please contact our dispatch team directly at (915) 555-0123.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
