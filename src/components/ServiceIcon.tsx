import { 
  Zap, 
  Thermometer, 
  Radar, 
  Droplets, 
  Shield, 
  Wrench, 
  Flame, 
  Bath, 
  Building 
} from 'lucide-react';

const icons: Record<string, any> = {
  Zap,
  Thermometer,
  Radar,
  Droplets,
  Shield,
  Wrench,
  Flame,
  Bath,
  Building
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] || Wrench;
  return <Icon className={className} />;
}
