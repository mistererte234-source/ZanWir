import {
  BookOpen,
  Compass,
  HeartHandshake,
  Mic2,
  Moon,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Sunrise,
  Users,
} from 'lucide-react';

interface BabIconProps {
  name: string;
  className?: string;
}

export function BabIcon({ name, className = 'w-5 h-5' }: BabIconProps) {
  switch (name) {
    case 'BookOpen':
      return <BookOpen className={className} />;
    case 'ScrollText':
      return <ScrollText className={className} />;
    case 'Users':
      return <Users className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'Mic2':
      return <Mic2 className={className} />;
    case 'Moon':
      return <Moon className={className} />;
    case 'HeartHandshake':
      return <HeartHandshake className={className} />;
    case 'Sunrise':
      return <Sunrise className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    default:
      return <BookOpen className={className} />;
  }
}
