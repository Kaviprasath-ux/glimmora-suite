import * as OutlineIcons from '@heroicons/react/24/outline';
import * as SolidIcons from '@heroicons/react/24/solid';

export type IconName = keyof typeof OutlineIcons | keyof typeof SolidIcons;
type IconVariant = 'outline' | 'solid';
type IconSize = 'sm' | 'md' | 'lg' | 'xl';

interface IconProps {
  name: IconName;
  variant?: IconVariant;
  size?: IconSize;
  className?: string;
}

const sizeMap: Record<IconSize, string> = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
  xl: 'w-8 h-8',
};

export const Icon: React.FC<IconProps> = ({
  name,
  variant = 'outline',
  size = 'md',
  className = ''
}) => {
  const IconComponent = variant === 'solid'
    ? SolidIcons[name as keyof typeof SolidIcons]
    : OutlineIcons[name as keyof typeof OutlineIcons];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  return (
    <IconComponent
      className={`${sizeMap[size]} ${className}`}
      aria-hidden="true"
    />
  );
};
