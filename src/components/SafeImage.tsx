import * as React from 'react';
import { useState } from 'react';
import { ImageOff, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt?: string;
  fallbackSrc?: string;
  className?: string;
  containerClassName?: string;
}

export function SafeImage({ 
  src, 
  alt, 
  fallbackSrc = 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop', 
  className,
  containerClassName,
  ...props 
}: SafeImageProps) {
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const imgRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    if (imgRef.current?.complete) {
      setIsLoading(false);
    }
  }, [src]);

  return (
    <div className={cn("relative overflow-hidden bg-brand-navy/5 flex items-center justify-center", containerClassName)}>
      {isLoading && !isError && (
        <div className="absolute inset-0 flex items-center justify-center z-10 bg-brand-gray-light">
          <Loader2 className="w-6 h-6 text-brand-orange animate-spin" />
        </div>
      )}
      
      {isError ? (
        <div className="flex flex-col items-center justify-center p-8 text-slate-400 bg-brand-gray-light w-full h-full border border-gray-100">
          <ImageOff className="w-8 h-8 mb-4 opacity-20" />
          <span className="text-[10px] font-black tracking-widest leading-none text-center">Visual Uplink Failed</span>
        </div>
      ) : (
        <img
          key={src}
          ref={imgRef}
          src={src || fallbackSrc}
          alt={alt}
          className={cn(
            "transition-all duration-700",
            isLoading ? "opacity-0 scale-105" : "opacity-100 scale-100",
            className
          )}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsError(true);
            setIsLoading(false);
          }}
          {...props}
        />
      )}
    </div>
  );
}
