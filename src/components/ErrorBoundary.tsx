import React, { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: undefined });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-brand-navy flex items-center justify-center p-6 text-white font-sans">
          <div className="max-w-xl w-full space-y-12 border-t-[20px] border-brand-orange bg-brand-navy/50 p-12 md:p-16 shadow-2xl relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 -mr-16 -mt-16 rotate-45"></div>
            
            <div className="space-y-6 relative z-10">
              <div className="inline-block px-4 py-1 bg-brand-orange text-brand-navy text-[10px] font-black tracking-[0.3em] mb-4">
                System Failure
              </div>
              <h1 className="text-4xl md:text-6xl font-black leading-none tracking-tighter italic">
                Critical <br/>Malfunction.
              </h1>
              <p className="text-[11px] font-bold text-slate-400 tracking-widest leading-relaxed">
                An unexpected intrusion has compromised the current session data. Please re-authorize the deployment.
              </p>
              
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <div className="bg-black/40 p-4 font-mono text-[10px] text-red-400 overflow-auto max-h-32 border-l border-red-900/50">
                  {this.state.error.message}
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 relative z-10">
              <Button 
                onClick={this.handleReset}
                className="bg-brand-orange hover:bg-brand-orange/90 text-white rounded-none px-8 py-6 font-black text-[10px] tracking-widest flex items-center gap-3 transition-all active:scale-95"
              >
                <RefreshCw className="w-4 h-4" />
                Reset Manifest
              </Button>
              <Button 
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-brand-navy rounded-none px-8 py-6 font-black text-[10px] tracking-widest flex items-center gap-3 transition-all active:scale-95"
                onClick={() => window.location.href = '/'}
              >
                <Home className="w-4 h-4" />
                Return to Base
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
