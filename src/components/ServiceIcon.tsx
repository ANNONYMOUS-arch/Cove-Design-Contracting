import {
  BatteryCharging,
  Building,
  Compass,
  Grid2x2,
  Hammer,
  HardHat,
  Layers,
  Lightbulb,
  Paintbrush,
  PanelTop,
  ShieldCheck,
  Sofa,
  SquareStack,
  Sun,
  Tv,
  Wrench,
  Zap,
} from 'lucide-react';
import { ServiceIconKey } from '../data/companyData';

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ icon, className = 'h-5 w-5' }: ServiceIconProps) {
  switch (icon) {
    case 'hard-hat':
      return <HardHat className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'hammer':
      return <Hammer className={className} aria-hidden="true" />;
    case 'sofa':
      return <Sofa className={className} aria-hidden="true" />;
    case 'grid':
      return <Grid2x2 className={className} aria-hidden="true" />;
    case 'square-stack':
      return <SquareStack className={className} aria-hidden="true" />;
    case 'panel-top':
      return <PanelTop className={className} aria-hidden="true" />;
    case 'paintbrush':
      return <Paintbrush className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'battery-charging':
      return <BatteryCharging className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'tv':
      return <Tv className={className} aria-hidden="true" />;
    case 'building':
      return <Building className={className} aria-hidden="true" />;
    default:
      return <Building className={className} aria-hidden="true" />;
  }
}
