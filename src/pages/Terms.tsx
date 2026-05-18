import * as React from 'react';

export default function Terms() {
  return (
    <div className="pt-24 pb-0">
      <section className="bg-brand-navy py-16 md:py-24 text-white relative overflow-hidden">
        <div className="section-container relative z-10">
          <div className="inline-block px-4 py-1 bg-brand-orange text-brand-navy text-[10px] font-black tracking-[0.3em] mb-6">
            Terms of Operation
          </div>
          <h1 className="text-5xl md:text-8xl font-black leading-none tracking-tighter mb-6">
            Terms of <br/>Service.
          </h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium max-w-2xl">
            Standard Operating Procedures for all Innovative Plumbing deployments.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/4 h-full bg-brand-orange/5 -skew-x-12 translate-x-1/2"></div>
      </section>

      <section className="section-container py-16 md:py-24">
        <div className="max-w-4xl space-y-16">
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-brand-navy tracking-tighter">01 // Scope of Service</h2>
            <p className="text-[11px] font-bold tracking-tight text-slate-500 leading-relaxed">
              Innovative Plumbing provides professional diagnostic and repair services for residential and commercial plumbing infrastructures in the El Paso region. All deployments are subject to technician availability and safety assessment.
            </p>
          </div>

          <div className="space-y-6 border-t border-gray-100 pt-16">
            <h2 className="text-2xl font-black text-brand-navy tracking-tighter">02 // Authorizations & Approvals</h2>
            <p className="text-[11px] font-bold tracking-tight text-slate-500 leading-relaxed">
              No repair protocols will be executed without the explicit authorization of the property owner or an authorized representative. Estimates are valid for 30 cycles (days) from the date of diagnostic issuance.
            </p>
          </div>

          <div className="space-y-6 border-t border-gray-100 pt-16">
            <h2 className="text-2xl font-black text-brand-navy tracking-tighter">03 // Liability & Insurance</h2>
            <p className="text-[11px] font-bold tracking-tight text-slate-500 leading-relaxed">
              Innovative Plumbing is a fully licensed (M-79936) and insured operation. We assume operational liability for work performed according to the agreed-upon manifest. We are not responsible for pre-existing structural failures outside the scope of our deployment.
            </p>
          </div>

          <div className="space-y-6 border-t border-gray-100 pt-16 pb-20">
            <h2 className="text-2xl font-black text-brand-navy tracking-tighter">04 // Emergency Dispatch</h2>
            <p className="text-[11px] font-bold tracking-tight text-slate-500 leading-relaxed">
              Emergency dispatch requests are prioritized based on infrastructure criticality. Additional fees may apply for deployments executed outside standard operation hours (Mon-Fri 8:00 AM - 5:00 PM).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
