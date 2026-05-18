import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-24 pb-20">
      <div className="section-container text-center space-y-12 max-w-2xl">
        <div className="relative inline-block">
          <div className="text-[12rem] md:text-[16rem] font-black leading-none text-brand-navy/5 tracking-tighter select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-brand-orange text-white flex items-center justify-center rotate-45 shadow-2xl">
              <AlertTriangle className="w-12 h-12 -rotate-45" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="inline-block px-4 py-1 bg-brand-navy text-white text-[10px] font-black tracking-[0.3em] mb-4">
            Navigation Failure
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-brand-navy tracking-tighter leading-none italic">
            Sector <br/>Unreachable.
          </h1>
          <p className="text-[11px] font-bold text-slate-400 tracking-widest max-w-sm mx-auto leading-relaxed">
            The coordinates provided do not match any recognized infrastructure in the El Paso plumbing manifest.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-10">
          <Button size="lg" className="bg-brand-navy text-white hover:bg-brand-navy/90 rounded-none px-12 py-8 font-black text-xs tracking-widest shadow-2xl" asChild>
            <Link to="/" className="flex items-center gap-3">
              <ArrowLeft className="w-4 h-4" />
              Return to Dispatch
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white rounded-none px-12 py-8 font-black text-xs tracking-widest" asChild>
            <Link to="/services">View Manifest</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
