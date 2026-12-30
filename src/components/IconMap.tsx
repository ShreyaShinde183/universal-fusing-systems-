import {
  Factory,
  ShieldCheck,
  CheckCircle2,
  SlidersHorizontal,
  Headphones,
  Award,
  Flag,
  Handshake,
  GraduationCap,
  Building2,
  Users,
  CreditCard,
  Lock,
  Wifi,
  QrCode,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Factory,
  ShieldCheck,
  CheckCircle2,
  SlidersHorizontal,
  Headphones,
  Award,
  Flag,
  Handshake,
  GraduationCap,
  Building2,
  Users,
  CreditCard,
  Lock,
  Wifi,
  QrCode,
};

export function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? ShieldCheck;
  return <Icon className={className} />;
}
