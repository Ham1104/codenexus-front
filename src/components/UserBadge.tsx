import { UserRole, DeveloperLevel } from '../types';
import { 
  Code, 
  Heart, 
  Building2, 
  Calendar, 
  Users,
  TrendingUp,
  Award,
  Star
} from 'lucide-react';

interface UserBadgeProps {
  role?: UserRole;
  level?: DeveloperLevel;
  className?: string;
}

const roleConfig: Record<UserRole, { icon: React.ReactNode; label: string; color: string }> = {
  developer: {
    icon: <Code className="w-4 h-4" />,
    label: 'Desarrollador',
    color: 'bg-blue-100 text-blue-800 border-blue-300'
  },
  volunteer: {
    icon: <Heart className="w-4 h-4" />,
    label: 'Voluntario',
    color: 'bg-pink-100 text-pink-800 border-pink-300'
  },
  tech_unit: {
    icon: <Building2 className="w-4 h-4" />,
    label: 'Unidad de Tecnología',
    color: 'bg-purple-100 text-purple-800 border-purple-300'
  },
  tech_event_company: {
    icon: <Calendar className="w-4 h-4" />,
    label: 'Empresa de Eventos Tech',
    color: 'bg-green-100 text-green-800 border-green-300'
  },
  event_organizer: {
    icon: <Users className="w-4 h-4" />,
    label: 'Organizador de Eventos',
    color: 'bg-orange-100 text-orange-800 border-orange-300'
  }
};

const levelConfig: Record<DeveloperLevel, { icon: React.ReactNode; label: string; color: string }> = {
  junior: {
    icon: <Star className="w-3 h-3" />,
    label: 'Junior',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-300'
  },
  mid: {
    icon: <TrendingUp className="w-3 h-3" />,
    label: 'Mid',
    color: 'bg-blue-100 text-blue-800 border-blue-300'
  },
  senior: {
    icon: <Award className="w-3 h-3" />,
    label: 'Senior',
    color: 'bg-indigo-100 text-indigo-800 border-indigo-300'
  },
  lead: {
    icon: <Award className="w-3 h-3" />,
    label: 'Lead',
    color: 'bg-purple-100 text-purple-800 border-purple-300'
  },
  architect: {
    icon: <Award className="w-3 h-3" />,
    label: 'Architect',
    color: 'bg-red-100 text-red-800 border-red-300'
  }
};

export default function UserBadge({ role, level, className = '' }: UserBadgeProps) {
  if (!role) {
    return null;
  }
  
  const roleInfo = roleConfig[role];
  
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${roleInfo.color}`}>
        {roleInfo.icon}
        {roleInfo.label}
      </span>
      {role === 'developer' && level && (
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${levelConfig[level].color}`}>
          {levelConfig[level].icon}
          {levelConfig[level].label}
        </span>
      )}
    </div>
  );
}
