import {
  Award,
  BookOpen,
  Compass,
  Cross,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { SchoolIconName } from "@/config/school.config";

const ICON_MAP: Record<SchoolIconName, LucideIcon> = {
  "book-open": BookOpen,
  "graduation-cap": GraduationCap,
  "flask-conical": FlaskConical,
  trophy: Trophy,
  cross: Cross,
  "shield-check": ShieldCheck,
  award: Award,
  "heart-handshake": HeartHandshake,
  users: Users,
  compass: Compass,
  sparkles: Sparkles,
  target: Target,
};

interface SchoolIconProps {
  name: SchoolIconName;
  className?: string;
}

export function SchoolIcon({ name, className = "h-5 w-5" }: SchoolIconProps) {
  const Icon = ICON_MAP[name] ?? Award;
  return <Icon className={className} aria-hidden="true" />;
}
