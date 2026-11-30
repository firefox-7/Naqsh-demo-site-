import React from 'react';
import {
  Scissors,
  Baby,
  Activity,
  Ambulance,
  Droplets,
  HeartPulse,
  Brain,
  ShieldPlus,
  Stethoscope,
  Bone,
  HeartHandshake,
  Clock,
  UserCheck,
  ShieldCheck,
  Microscope,
  MapPin,
  Building2,
  Siren,
} from 'lucide-react';

interface DepartmentIconProps {
  name: string;
  className?: string;
}

export const DepartmentIcon: React.FC<DepartmentIconProps> = ({
  name,
  className = 'w-5 h-5',
}) => {
  const props = { className, strokeWidth: 1.5 };
  switch (name) {
    case 'Scissors':
      return <Scissors {...props} />;
    case 'Baby':
      return <Baby {...props} />;
    case 'Activity':
      return <Activity {...props} />;
    case 'Ambulance':
      return <Ambulance {...props} />;
    case 'Droplets':
      return <Droplets {...props} />;
    case 'HeartPulse':
      return <HeartPulse {...props} />;
    case 'Brain':
      return <Brain {...props} />;
    case 'ShieldPlus':
      return <ShieldPlus {...props} />;
    case 'Stethoscope':
    case 'stethoscope':
      return <Stethoscope {...props} />;
    case 'Bone':
      return <Bone {...props} />;
    case 'HeartHandshake':
    case 'heart-handshake':
      return <HeartHandshake {...props} />;
    case 'building-2':
      return <Building2 {...props} />;
    case 'siren':
      return <Siren {...props} />;
    case 'Clock':
      return <Clock {...props} />;
    case 'UserCheck':
      return <UserCheck {...props} />;
    case 'ShieldCheck':
      return <ShieldCheck {...props} />;
    case 'Microscope':
      return <Microscope {...props} />;
    case 'MapPin':
      return <MapPin {...props} />;
    default:
      return <Stethoscope {...props} />;
  }
};
