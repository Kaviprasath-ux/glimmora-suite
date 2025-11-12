import { Icon, IconName } from './Icon';
import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'link01' | 'link02' |
                     'destructive-primary' | 'destructive-secondary' | 'destructive-tertiary' |
                     'destructive-link01';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
  icon?: IconName;
  iconVariant?: 'outline' | 'solid';
  iconSize?: 'sm' | 'md' | 'lg';
  iconPosition?: 'left' | 'right';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  icon,
  iconVariant = 'outline',
  iconSize = 'md',
  iconPosition = 'left',
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = "inline-flex items-center gap-2 px-5 py-3 rounded-lg font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants: Record<ButtonVariant, string> = {
    primary: "bg-brand-500 text-white hover:bg-brand-600 focus:ring-brand-400 disabled:bg-neutral-100 disabled:text-neutral-400",
    secondary: "bg-white text-brand-500 border border-brand-500 hover:bg-brand-50 focus:ring-brand-400 disabled:border-neutral-200 disabled:text-neutral-400",
    tertiary: "bg-white text-neutral-700 border border-neutral-300 hover:bg-neutral-50 focus:ring-neutral-400 disabled:border-neutral-200 disabled:text-neutral-400",
    link01: "bg-brand-50 text-brand-500 hover:text-brand-600 focus:ring-brand-400",
    link02: "bg-neutral-50 text-neutral-700 hover:text-neutral-800 focus:ring-neutral-400",
    'destructive-primary': "bg-error-600 text-white hover:bg-error-700 focus:ring-error-400 disabled:bg-neutral-100 disabled:text-neutral-400",
    'destructive-secondary': "bg-white text-error-600 border border-error-600 hover:bg-error-50 focus:ring-error-400 disabled:border-neutral-200 disabled:text-neutral-400",
    'destructive-tertiary': "bg-white text-error-600 border border-error-200 hover:bg-error-50 focus:ring-error-400 disabled:border-neutral-200 disabled:text-neutral-400",
    'destructive-link01': "bg-error-50 text-error-600 hover:text-error-700 focus:ring-error-400",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && iconPosition === 'left' && (
        <Icon name={icon} variant={iconVariant} size={iconSize} />
      )}
      {children}
      {icon && iconPosition === 'right' && (
        <Icon name={icon} variant={iconVariant} size={iconSize} />
      )}
    </button>
  );
};
